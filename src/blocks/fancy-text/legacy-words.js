/**
 * Which typing words a Fancy Text block saved up to 2.3.22 shows. Same rules as
 * blocks-config/fancy-text/legacy-words.php, which the front end uses until the block is saved again.
 *
 * That markup holds the words twice: in the block comment (repeaterFancyText, stored only when not the
 * default) and in data-strings. WPML's Classic Translation Editor translated both, the Advanced Translation
 * Editor only the comment, and some translations have only data-strings translated. A custom prefix or
 * suffix tells which copy went through translation: both editors always translated its span text, so when
 * the comment copy of the prefix equals the span, the comment copy of the words was translated with it.
 */
export const DEFAULT_WORDS = ["Designer", "Awesome", "Developer"];

// As PHP is_scalar(): what the PHP twin accepts as a stored value.
const isScalar = (value) => ["string", "number", "boolean"].includes(typeof value);

export const splitWords = (list) =>
    "" === String(list).trim()
        ? []
        : String(list)
              .split(",")
              .map((word) => word.trim());

/**
 * @param {?string} dataStrings The saved data-strings, or null when the markup has none.
 * @param {Object}  stored      The attributes stored in the block comment (no defaults filled in).
 * @param {?string} spanPrefix  The saved prefix span text, trimmed.
 * @param {?string} spanSuffix  The saved suffix span text, trimmed.
 * @return {string[]} The words.
 */
export function resolveLegacyWords(dataStrings, stored, spanPrefix, spanSuffix) {
    const storedWords = Array.isArray(stored.repeaterFancyText)
        ? stored.repeaterFancyText
              .filter((item) => item && isScalar(item.title))
              .map((item) => String(item.title).trim())
        : null;

    if (null === dataStrings || undefined === dataStrings) {
        return storedWords ?? DEFAULT_WORDS;
    }
    const listed = splitWords(dataStrings);
    if (
        null === storedWords ||
        (storedWords.length === listed.length &&
            storedWords.every((word, index) => word === listed[index]))
    ) {
        return listed;
    }

    const signals = [
        ["prefix", spanPrefix],
        ["suffix", spanSuffix],
    ]
        .filter(([name]) => isScalar(stored[name]))
        .map(([name, span]) => String(stored[name]).trim() === String(span ?? "").trim());
    if (!signals.length) {
        // Only the Advanced Translation Editor leaves the two copies different with nothing else to
        // compare, and it translates the comment copy.
        return storedWords;
    }
    return signals.includes(false) ? listed : storedWords;
}
