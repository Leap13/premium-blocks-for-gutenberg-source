<?php
/**
 * PA Admin Bar
 */

// namespace PremiumAddons\Admin\Includes;

// use PremiumAddons\Includes\Helper_Functions;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Feedback
 */
class Feedback {

	/**
	 * Class instance
	 *
	 * @var instance
	 */
	private static $instance = null;

	/**
	 * Constructor for the class
	 */
	private function __construct() {

		add_action( 'admin_footer-plugins.php', array( $this, 'create_popup' ) );
		add_action( 'wp_ajax_pb_handle_feedback_action', array( $this, 'send' ) );
	}


	/**
	 * The nonce action of the form.
	 */
	const NONCE_ACTION = 'pb_deactivation_feedback';

	/**
	 * Where the form's "privacy policy" link goes.
	 */
	const PRIVACY_URL = 'https://premiumblocks.io/privacy-policy/';

	/**
	 * The reasons the form offers. Anything else is refused.
	 *
	 * @return string[]
	 */
	public static function reasons() {
		return array( 'temp', 'setup', 'e-issues', 'documentation', 'features', 'better-plugin', 'incompatibility', 'maintenance' );
	}

	/**
	 * Reduce a submitted form to the values that may be sent: the reason, the comment and the e-mail address
	 * the person typed. Every other field of the request is ignored.
	 *
	 * @param mixed $data The "data" field of the request.
	 * @return array|null Null when no listed reason was chosen.
	 */
	public static function clean( $data ) {
		$data   = is_array( $data ) ? wp_unslash( $data ) : array();
		$reason = isset( $data['feedback'] ) && is_string( $data['feedback'] ) ? $data['feedback'] : '';

		if ( ! in_array( $reason, self::reasons(), true ) ) {
			return null;
		}

		$details = isset( $data['suggestions'] ) && is_string( $data['suggestions'] ) ? sanitize_textarea_field( $data['suggestions'] ) : '';
		$details = function_exists( 'mb_substr' ) ? mb_substr( $details, 0, 1000 ) : substr( $details, 0, 1000 );

		// Judged as typed: an address that is not valid is dropped, never repaired into a different one.
		$email = isset( $data['email'] ) && is_string( $data['email'] ) ? trim( $data['email'] ) : '';
		$email = ( '' !== $email && is_email( $email ) ) ? sanitize_email( $email ) : '';

		return array(
			'reason'  => $reason,
			'details' => $details,
			'email'   => $email,
		);
	}

	/**
	 * What is sent to the feedback service: the reason, the comment, the plugin version, and the e-mail address
	 * only when the person typed one. Nothing is read from the site or from the user's account.
	 *
	 * @param array $clean The result of clean().
	 * @return array
	 */
	public static function request_body( array $clean ) {
		$body = array(
			'wordpress' => array(
				'deactivated_plugin' => array(
					'version'           => PREMIUM_BLOCKS_VERSION,
					'uninstall_reason'  => $clean['reason'],
					'uninstall_details' => $clean['details'],
				),
			),
		);

		if ( '' !== $clean['email'] ) {
			$body['user'] = array(
				'email' => $clean['email'],
			);
		}

		return $body;
	}

	/**
	 * Handle "Submit & Deactivate". "Skip & Deactivate" never reaches the server.
	 */
	public static function send() {

		$nonce = isset( $_POST['nonce'] ) && is_string( $_POST['nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['nonce'] ) ) : '';

		if ( ! wp_verify_nonce( $nonce, self::NONCE_ACTION ) ) {
			wp_send_json_error( array( 'code' => 'pbg_feedback_bad_nonce' ), 403 );
			return;
		}

		if ( ! current_user_can( 'activate_plugins' ) ) {
			wp_send_json_error( array( 'code' => 'pbg_feedback_not_allowed' ), 403 );
			return;
		}

		// phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- clean() keeps three fields and sanitizes each.
		$clean = self::clean( isset( $_POST['data'] ) ? $_POST['data'] : null );

		if ( null === $clean ) {
			wp_send_json_error( array( 'code' => 'pbg_feedback_bad_reason' ), 400 );
			return;
		}

		$response = wp_safe_remote_request(
			'https://feedback.premiumblocks.io/wp-json/feedback/v2/add',
			array(
				'headers'     => array(
					'Content-Type' => 'application/json',
				),
				'body'        => wp_json_encode( self::request_body( $clean ) ),
				'timeout'     => 20,
				'method'      => 'POST',
				'httpversion' => '1.1',
				// WordPress would otherwise name its version and this site's address here.
				'user-agent'  => 'Premium Blocks for Gutenberg/' . PREMIUM_BLOCKS_VERSION,
				// The feedback goes to the address above and nowhere else, whatever that server answers.
				'redirection' => 0,
			)
		);

		$status = is_wp_error( $response ) ? 0 : (int) wp_remote_retrieve_response_code( $response );

		if ( $status < 200 || $status > 299 ) {
			wp_send_json_error( array( 'code' => 'pbg_feedback_not_sent' ), 502 );
			return;
		}

		wp_send_json_success();
	}

	/**
	 * Method generates Feedback popup
	 */
	public function create_popup() {

		if ( ! current_user_can( 'activate_plugins' ) ) {
			return;
		}

		$questions = array(
			'setup'           => __( 'What was the difficult part?', 'premium-blocks-for-gutenberg' ),
			'e-issues'        => __( 'What was the issue?', 'premium-blocks-for-gutenberg' ),
			'documentation'   => __( 'What can we describe more?', 'premium-blocks-for-gutenberg' ),
			'features'        => __( 'How could we improve?', 'premium-blocks-for-gutenberg' ),
			'better-plugin'   => __( 'Can you mention it?', 'premium-blocks-for-gutenberg' ),
			'incompatibility' => __( 'With what plugin or theme is incompatible?', 'premium-blocks-for-gutenberg' ),
			'maintenance'     => __( 'Please specify:', 'premium-blocks-for-gutenberg' ),
		);

		$labels = array(
			'temp'            => __( 'Temporary deactivation.', 'premium-blocks-for-gutenberg' ),
			'setup'           => __( 'Set up is too difficult.', 'premium-blocks-for-gutenberg' ),
			'e-issues'        => __( 'Causes issues with Gutenberg Editor.', 'premium-blocks-for-gutenberg' ),
			'documentation'   => __( 'Lack of documentation.', 'premium-blocks-for-gutenberg' ),
			'features'        => __( 'Not the features I wanted.', 'premium-blocks-for-gutenberg' ),
			'better-plugin'   => __( 'Found a better plugin.', 'premium-blocks-for-gutenberg' ),
			'incompatibility' => __( 'Incompatible with theme or plugin.', 'premium-blocks-for-gutenberg' ),
			'maintenance'     => __( 'Other..', 'premium-blocks-for-gutenberg' ),
		);

		?>
			<div class="pb-deactivation-popup hidden" data-type="wrapper" data-slug="premium-blocks-for-gutenberg" data-nonce="<?php echo esc_attr( wp_create_nonce( self::NONCE_ACTION ) ); ?>">
				<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="pb-feedback-title" tabindex="-1">
					<button type="button" class="close" aria-label="<?php esc_attr_e( 'Close', 'premium-blocks-for-gutenberg' ); ?>"><i class="dashicons dashicons-no" aria-hidden="true"></i></button>
					<div class="body">
						<section class="title-wrap">
							<div class="pb-img-wrap">
								<img src="<?php echo esc_url( PREMIUM_BLOCKS_URL . 'admin/images/premium-blocks-logo-dark-scheme.png' ); ?>" alt="">
							</div>
							<p id="pb-feedback-title"><?php esc_html_e( 'Sorry to see you go', 'premium-blocks-for-gutenberg' ); ?></p>
						</section>
						<section class="messages-wrap">
							<p><?php esc_html_e( 'Would you quickly give us your reason for doing so?', 'premium-blocks-for-gutenberg' ); ?></p>
						</section>
						<section class="options-wrap">
							<?php foreach ( self::reasons() as $reason ) : ?>
							<label>
								<input type="radio" name="feedback" value="<?php echo esc_attr( $reason ); ?>">
								<?php echo esc_html( $labels[ $reason ] ); ?>
							</label>
							<?php endforeach; ?>
						</section>
						<section class="messages-wrap hidden" data-feedback>
							<?php foreach ( $questions as $reason => $question ) : ?>
							<p class="hidden" data-feedback="<?php echo esc_attr( $reason ); ?>"><?php echo esc_html( $question ); ?></p>
							<?php endforeach; ?>
						</section>
						<section class="options-wrap hidden" data-feedback>
							<label>
								<textarea name="suggestions" rows="2" maxlength="1000" aria-label="<?php esc_attr_e( 'Your comment (optional)', 'premium-blocks-for-gutenberg' ); ?>"></textarea>
							</label>
						</section>
						<section class="messages-wrap hidden" data-feedback>
							<p><label for="pb-feedback-email"><?php esc_html_e( 'Your e-mail address (optional), if you would like a reply from our support team:', 'premium-blocks-for-gutenberg' ); ?></label></p>
						</section>
						<section class="options-wrap hidden" data-feedback>
							<label>
								<input type="email" id="pb-feedback-email" name="email" value="" autocomplete="off">
							</label>
						</section>
						<section class="messages-wrap pb-feedback-disclosure">
							<p>
								<?php esc_html_e( '"Submit & Deactivate" sends us the reason you chose, your comment, the plugin version, and your e-mail address if you typed one. We use the address only to reply to this feedback. Nothing else about you or your site is sent. "Skip & Deactivate" sends nothing.', 'premium-blocks-for-gutenberg' ); ?>
								<a href="<?php echo esc_url( self::PRIVACY_URL ); ?>" target="_blank" rel="noopener noreferrer"><?php esc_html_e( 'Privacy policy', 'premium-blocks-for-gutenberg' ); ?></a>
							</p>
						</section>

						<section class="buttons-wrap clearfix">
							<button type="button" class="pb-deactivate-btn pb-deactivate-skip" data-action="skip"><?php esc_html_e( 'Skip & Deactivate', 'premium-blocks-for-gutenberg' ); ?></button>
							<button type="button" class="pb-deactivate-btn pb-deactivate-submit" data-action="submit" disabled><?php esc_html_e( 'Submit & Deactivate', 'premium-blocks-for-gutenberg' ); ?></button>
						</section>
					</div>

				</div>
			</div>
			<?php
	}

	/**
	 * Creates and returns an instance of the class
	 *
	 * @since 3.20.9
	 * @access public
	 *
	 * @return object
	 */
	public static function get_instance() {

		if ( ! isset( self::$instance ) ) {

			self::$instance = new self();

		}

		return self::$instance;
	}
}
