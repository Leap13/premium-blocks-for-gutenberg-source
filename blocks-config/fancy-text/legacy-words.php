<?php
/**
 * Fancy Text: which typing words a block saved up to 2.3.22 shows.
 *
 * That markup holds the words twice: in the block comment (`repeaterFancyText`, stored only when not the
 * default) and in `data-strings`. WPML's Classic Translation Editor translated both; the Advanced
 * Translation Editor translated only the comment; some translations have only `data-strings` translated.
 * A custom prefix or suffix tells which copy went through translation: both editors always translated
 * its span text, so when the comment copy of the prefix equals the span, the comment copy of the words
 * was translated with it.
 * Same rules as src/blocks/fancy-text/legacy-words.js, which the editor uses when it upgrades the block.
 *
 * No WordPress dependency, so tests/php can load it on its own.
 *
 * @package Premium_Blocks_For_Gutenberg
 */

if (! defined('ABSPATH')) {
    exit;
}

/**
 * Split a `data-strings` list the way the front-end script does, trimming each word.
 *
 * @param string $list Comma-separated words.
 * @return string[]
 */
function pbg_fancy_text_split_words($list)
{
    if ('' === trim((string) $list)) {
        return array();
    }
    return array_map('trim', explode(',', (string) $list));
}

/**
 * The typing words of a block saved up to 2.3.22.
 *
 * @param string|null $data_strings The saved `data-strings`, or null when the markup has none.
 * @param array       $stored_attrs The attributes stored in the block comment (no defaults filled in).
 * @param string|null $span_prefix  The saved prefix span text, trimmed.
 * @param string|null $span_suffix  The saved suffix span text, trimmed.
 * @return string[] The words.
 */
function pbg_fancy_text_resolve_legacy_words($data_strings, array $stored_attrs, $span_prefix, $span_suffix)
{
    $stored = null;
    if (isset($stored_attrs['repeaterFancyText']) && is_array($stored_attrs['repeaterFancyText'])) {
        $stored = array();
        foreach ($stored_attrs['repeaterFancyText'] as $item) {
            if (is_array($item) && isset($item['title']) && is_scalar($item['title'])) {
                $stored[] = trim((string) $item['title']);
            }
        }
    }

    if (null === $data_strings) {
        return null !== $stored ? $stored : array('Designer', 'Awesome', 'Developer');
    }
    $listed = pbg_fancy_text_split_words($data_strings);
    if (null === $stored || $stored === $listed) {
        return $listed;
    }

    $signals = array();
    foreach (array('prefix' => $span_prefix, 'suffix' => $span_suffix) as $name => $span) {
        if (isset($stored_attrs[$name]) && is_scalar($stored_attrs[$name])) {
            $signals[] = trim((string) $stored_attrs[$name]) === trim((string) $span);
        }
    }
    if (! $signals) {
        // Only the Advanced Translation Editor leaves the two copies different with nothing else to compare,
        // and it translates the comment copy.
        return $stored;
    }
    return in_array(false, $signals, true) ? $listed : $stored;
}
