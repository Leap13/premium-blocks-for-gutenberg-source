<?php

/**
 * Server-side rendering of the `pbg/fancy-text` block.
 *
 * @package WordPress
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

require_once __DIR__ . '/legacy-words.php';

/**
 * Get Fancy Text Block CSS
 *
 * Return Frontend CSS for Fancy Text.
 *
 * @access public
 *
 * @param array $attr option attribute.
 * @param string $unique_id option For block ID.
 */
function get_premium_fancy_text_css_style($attr, $unique_id)
{
    $css = new Premium_Blocks_css();

    $css->set_selector(":root:has(.{$unique_id}) .{$unique_id}.wp-block-premium-fancy-text");
    $css->pbg_render_spacing($attr, 'fancyMargin', 'margin', 'Desktop');

    $css->set_selector(".{$unique_id}.wp-block-premium-fancy-text");
    $css->pbg_render_spacing($attr, 'fancyPadding', 'padding', 'Desktop', null, '!important');
    $css->pbg_render_value($attr, 'fancyContentAlign', 'text-align', 'Desktop');

    // FancyText Style
    $css->set_selector('.' . $unique_id . '> .premium-fancy-text > .premium-fancy-text-title-slide li, .' . $unique_id . ' > .premium-fancy-text  > .premium-fancy-text-title-type, .' . $unique_id . ' .premium-fancy-text .premium-fancy-text-title-highlighted');
    $css->pbg_render_typography($attr, 'fancyTextTypography', 'Desktop');

    $css->set_selector('.' . $unique_id . '> .premium-fancy-text > .typed-cursor');
    $css->pbg_render_range($attr, 'fancyTextTypography.fontSize', 'font-size', 'Desktop');
    // Desktop non-responsive color set later...

    // Suffix, Prefix Style
    $css->set_selector('.' . $unique_id . '> .premium-fancy-text' . '> .premium-fancy-text-suffix-prefix');
    $css->pbg_render_typography($attr, 'prefixTypography', 'Desktop');

    $css->set_selector('.' . $unique_id . '> .premium-fancy-text');
    $css->pbg_render_value($attr, 'fancyContentAlign', 'text-align', 'Desktop');

    $css->set_selector('.' . $unique_id . '> .premium-fancy-text' . '> .premium-fancy-text-title-slide');
    $css->pbg_render_value($attr, 'fancyTextAlign', 'text-align', 'Desktop');

    // Non-responsive color styles.
    $css->set_selector('.' . $unique_id . ' .premium-fancy-text .premium-fancy-text-type, .' . $unique_id . ' .premium-fancy-text .premium-fancy-text-title-slide');
    $css->pbg_render_color($attr, 'fancyStyles[0].fancyTextColor', 'color', null, '!important');
    $css->pbg_render_color($attr, 'fancyStyles[0].fancyTextBGColor', 'background-color', null, '!important');

    $css->set_selector('.' . $unique_id . ' .premium-fancy-text .premium-fancy-text-suffix-prefix');
    $css->pbg_render_color($attr, 'PreStyles[0].textColor', 'color', null, '!important');
    $css->pbg_render_color($attr, 'PreStyles[0].textBGColor', 'background-color', null, '!important');

    $css->set_selector('.' . $unique_id . ' .premium-fancy-text-highlighted .premium-fancy-text-title-highlighted svg');
    $css->pbg_render_range($attr, 'highlightedShapeHeight', 'height', 'Desktop', 'calc(100% + ', ')', false);

    $css->set_selector('.' . $unique_id . ' .premium-fancy-text-highlighted .premium-fancy-text-title-highlighted svg path');
    $css->pbg_render_color($attr, 'highlightedShapeColor', 'stroke', null, '!important');

    $css->set_selector('.' . $unique_id . '> .premium-fancy-text > .typed-cursor');
    $css->pbg_render_color($attr, 'fancyStyles[0].cursorColor', 'color', null, '!important');

    $css->render_responsive(function ($css, $device) use ($attr, $unique_id) {
        $css->set_selector(":root:has(.{$unique_id}) .{$unique_id}.wp-block-premium-fancy-text");
        $css->pbg_render_spacing($attr, 'fancyMargin', 'margin', $device);

        $css->set_selector(".{$unique_id}.wp-block-premium-fancy-text");
        $css->pbg_render_spacing($attr, 'fancyPadding', 'padding', $device, null, '!important');
        $css->pbg_render_value($attr, 'fancyContentAlign', 'text-align', $device);

        $css->set_selector('.' . $unique_id . '> .premium-fancy-text > .premium-fancy-text-title-slide li, .' . $unique_id . ' > .premium-fancy-text  > .premium-fancy-text-title-type, .' . $unique_id . ' .premium-fancy-text .premium-fancy-text-title-highlighted');
        $css->pbg_render_typography($attr, 'fancyTextTypography', $device);

        $css->set_selector('.' . $unique_id . '> .premium-fancy-text > .typed-cursor');
        $css->pbg_render_range($attr, 'fancyTextTypography.fontSize', 'font-size', $device);

        $css->set_selector('.' . $unique_id . '> .premium-fancy-text > .premium-fancy-text-suffix-prefix');
        $css->pbg_render_typography($attr, 'prefixTypography', $device);

        $css->set_selector('.' . $unique_id . '> .premium-fancy-text');
        $css->pbg_render_value($attr, 'fancyContentAlign', 'text-align', $device);

        $css->set_selector('.' . $unique_id . '> .premium-fancy-text > .premium-fancy-text-title-slide');
        $css->pbg_render_value($attr, 'fancyTextAlign', 'text-align', $device);

        $css->set_selector('.' . $unique_id . ' .premium-fancy-text-highlighted .premium-fancy-text-title-highlighted svg');
        $css->pbg_render_range($attr, 'highlightedShapeHeight', 'height', $device, 'calc(100% + ', ')', false);

        $css->set_selector('.' . $unique_id . ' .premium-fancy-text-highlighted .premium-fancy-text-title-highlighted svg path');
        $css->pbg_render_range($attr, 'highlightedShapeWidth', 'stroke-width', $device, null, '!important');
    });

    return $css->css_output();
}

/**
 * Renders the `premium/fancy-text` block on server.
 *
 * @param array    $attributes The block attributes.
 * @param string   $content    The saved content.
 * @param WP_Block $block      The parsed block.
 *
 * @return string Returns the post content with the legacy widget added.
 */
function render_block_pbg_fancy_text($attributes, $content, $block)
{
    $block_helpers = pbg_blocks_helper();

    // Enqueue required styles and scripts.
    if ($block_helpers->it_is_not_amp()) {
        wp_enqueue_script(
            'pbg-typed',
            PREMIUM_BLOCKS_URL . 'assets/js/lib/typed.js',
            array( 'jquery' ),
            PREMIUM_BLOCKS_VERSION,
            true
        );

        wp_enqueue_script(
            'pbg-fancy-text',
            PREMIUM_BLOCKS_URL . 'assets/js/minified/fancy-text.min.js',
            array( 'jquery', 'pbg-typed' ),
            PREMIUM_BLOCKS_VERSION,
            true
        );

    }

    return pbg_fancy_text_render_legacy_words($content, $block);
}

/**
 * Typing blocks saved without the word list (up to 2.3.22): write the words they should type into data-strings.
 *
 * Blocks saved since then keep their words as text in a hidden list, which fancy-text.js reads, and are
 * returned unchanged. Older typing markup carries the words twice (data-strings and the block comment),
 * and translation tools translated different copies, so pbg_fancy_text_resolve_legacy_words() picks the
 * translated one. set_attribute() escapes the value and fancy-text.js writes the words as text,
 * so a word is never parsed as HTML.
 *
 * @param string   $content The saved block markup.
 * @param WP_Block $block   The block; its parsed_block attrs are the ones stored in the comment.
 * @return string
 */
function pbg_fancy_text_render_legacy_words($content, $block)
{
    if (false !== strpos($content, 'premium-fancy-text-words') || false === strpos($content, 'data-effect="typing"')) {
        return $content;
    }

    $tags = new WP_HTML_Tag_Processor($content);
    if (! method_exists($tags, 'next_token')) {
        return $content;
    }

    $root  = false;
    $spans = array();
    $span  = null;
    while ($tags->next_token()) {
        $type = $tags->get_token_type();
        if ('#tag' === $type && ! $tags->is_tag_closer()) {
            if (! $root && $tags->has_class('premium-fancy-text') && null !== $tags->get_attribute('data-effect')) {
                if ('typing' !== $tags->get_attribute('data-effect')) {
                    return $content;
                }
                $root = $tags->set_bookmark('pbg-fancy-root');
            } elseif ('SPAN' === $tags->get_tag()) {
                $span = $tags->has_class('premium-fancy-text-prefix-text') ? 'prefix' : ($tags->has_class('premium-fancy-text-suffix-text') ? 'suffix' : null);
                if ($span) {
                    $spans[ $span ] = '';
                }
            }
        } elseif ('#text' === $type && $span) {
            $spans[ $span ] .= $tags->get_modifiable_text();
        } elseif ('#tag' === $type) {
            $span = null;
        }
    }

    if (! $root || ! $tags->seek('pbg-fancy-root')) {
        return $content;
    }

    // A bare data-strings attribute reads as true: an empty list.
    $listed = $tags->get_attribute('data-strings');
    $listed = null === $listed || is_string($listed) ? $listed : '';
    $stored = isset($block->parsed_block['attrs']) && is_array($block->parsed_block['attrs']) ? $block->parsed_block['attrs'] : array();
    $words  = pbg_fancy_text_resolve_legacy_words(
        $listed,
        $stored,
        isset($spans['prefix']) ? trim($spans['prefix']) : null,
        isset($spans['suffix']) ? trim($spans['suffix']) : null
    );
    $tags->set_attribute('data-strings', implode(',', $words));
    return $tags->get_updated_html();
}




/**
 * Register the fancy_text block.
 *
 * @uses render_block_pbg_fancy_text()
 * @throws WP_Error An WP_Error exception parsing the block definition.
 */
function register_block_pbg_fancy_text()
{
    if (! function_exists('register_block_type')) {
        return;
    }
    register_block_type(
        PREMIUM_BLOCKS_PATH . '/blocks-config/fancy-text',
        array(
            'render_callback' => 'render_block_pbg_fancy_text',
        )
    );
}

register_block_pbg_fancy_text();
