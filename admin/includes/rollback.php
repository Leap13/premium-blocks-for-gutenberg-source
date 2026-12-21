<?php

if ( ! defined( 'ABSPATH' ) ) {
	exit();
}

if ( ! class_exists( 'PBG_Rollback' ) ) {

	/**
	 * Class PBG_Rollback.
	 */
	class PBG_Rollback {

		/**
		 * Plugin URL
		 *
		 * @var package_url
		 */
		protected $package_url;

		/**
		 * Plugin Version
		 *
		 * @var version
		 */
		protected $version;

		/**
		 * Plugin Name
		 *
		 * @var plugin_name
		 */
		protected $plugin_name;

		/**
		 * Plugin Slug
		 *
		 * @var plugin_slug
		 */
		protected $plugin_slug;

		/**
		 * Class instance
		 *
		 * @var instance
		 */
		private static $instance = null;

		/**
		 * Constructor for the class
		 *
		 * @param array $args plugin args.
		 */
		public function __construct( $args = array() ) {
			foreach ( $args as $key => $value ) {
				$this->{$key} = $value;
			}
		}

		/**
		 * Print Inline Style
		 *
		 * Used to print inline style on rollback page
		 *
		 * @since 1.0.0
		 * @access private
		 */
		private function print_inline_style() {
			?>
			<style>
				.wrap {
					overflow: hidden;
				}

				h1 {
					background: #6ec1e4;
					text-align: center;
					color: #fff !important;
					padding: 70px !important;
					text-transform: uppercase;
					letter-spacing: 1px;
				}
				h1 img {
					max-width: 300px;
					display: block;
					margin: auto auto 50px;
				}
			</style>
			<?php
		}

		/**
		 * Whether a version may be installed through the Rollback screen.
		 *
		 * Only a plain release number ( digits and dots ) that WordPress.org lists for this plugin, compared
		 * exactly, and that is older than the running version. No beta, release candidate or development
		 * version, and nothing typed into the address by hand.
		 *
		 * @param mixed  $version Version asked for.
		 * @param array  $offered Versions read from WordPress.org ( Pb_Panel::get_rollback_versions() ).
		 * @param string $current Running version.
		 *
		 * @return bool
		 */
		public static function is_valid_version( $version, $offered, $current ) {
			if ( ! is_string( $version ) || ! preg_match( '/\A\d+(\.\d+)+\z/', $version ) ) {
				return false;
			}

			if ( ! is_array( $offered ) || ! in_array( $version, $offered, true ) ) {
				return false;
			}

			return version_compare( $version, $current, '<' );
		}

		/**
		 * The versions offered on the Version Control screen: the newest plain releases older than the running one.
		 *
		 * Betas, release candidates, development versions, trunk and the running or newer versions are left out
		 * before the list is cut to $max, so it is never filled with versions that cannot be installed.
		 *
		 * @param array  $versions Version numbers listed by WordPress.org, in any order.
		 * @param string $current  Running version.
		 * @param int    $max      How many to offer.
		 *
		 * @return string[] Newest first.
		 */
		public static function older_releases( $versions, $current, $max ) {
			$older = array();
			foreach ( (array) $versions as $version ) {
				$version = (string) $version;
				if ( preg_match( '/\A\d+(\.\d+)+\z/', $version ) && version_compare( $version, $current, '<' ) ) {
					$older[] = $version;
				}
			}
			usort( $older, 'version_compare' );

			return array_slice( array_reverse( $older ), 0, $max );
		}

		/**
		 * Install the chosen version over the running one.
		 *
		 * The same call WordPress uses for a plugin zip uploaded over an installed plugin: nothing is written to
		 * the update data, and the plugin is not deactivated. For this one install, WordPress keeps a temporary
		 * backup of the running version and restores it if the new files cannot be put in place.
		 *
		 * @since 1.0.0
		 * @access private
		 *
		 * @return bool|WP_Error|null The installer's result.
		 */
		protected function install() {
			require_once ABSPATH . 'wp-admin/includes/class-wp-upgrader.php';

			$logo_url = PREMIUM_BLOCKS_URL . 'admin/images/premium-blocks-logo-dark-scheme.png';

			$this->print_inline_style();

			// The plain skin: it prints progress and errors, and no activation step. This upgrader adds WordPress's
			// own temporary backup, as for a normal update, to its own install only: the old folder is moved aside
			// before the new files are copied, and put back if the install fails. Another install, wherever it is
			// started, uses its own upgrader and gets no backup of this plugin.
			$upgrader = new class(
				new \WP_Upgrader_Skin(
					array(
						'title' => '<img src="' . esc_url( $logo_url ) . '" alt="Premium Blocks">' . esc_html__( 'Rolling Back to Previous Version', 'premium-blocks-for-gutenberg' ),
					)
				),
				dirname( $this->plugin_name )
			) extends \Plugin_Upgrader {
				/**
				 * Folder of the plugin being rolled back.
				 *
				 * @var string
				 */
				private $pbg_slug;

				public function __construct( $skin, $slug ) {
					parent::__construct( $skin );
					$this->pbg_slug = $slug;
				}

				public function run( $options ) {
					$options['hook_extra']['temp_backup'] = array(
						'slug' => $this->pbg_slug,
						'src'  => WP_PLUGIN_DIR,
						'dir'  => 'plugins',
					);
					return parent::run( $options );
				}
			};

			$result = $upgrader->install( $this->package_url, array( 'overwrite_package' => true ) );

			return $result;
		}

		/**
		 * Run
		 *
		 * Trigger rollback functions
		 *
		 * @since 0.0.1
		 * @access private
		 *
		 * @return bool|WP_Error|null The installer's result.
		 */
		public function run() {
			return $this->install();
		}

		/**
		 *
		 * Creates and returns an instance of the class
		 *
		 * @since 1.0.0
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
}

if ( ! function_exists( 'pbg_rollback' ) ) {

	/**
	 * Returns an instance of the plugin class.
	 *
	 * @since  1.1.1
	 * @return object
	 */
	function pbg_rollback() {
		return PBG_Rollback::get_instance();
	}
}
pbg_rollback();