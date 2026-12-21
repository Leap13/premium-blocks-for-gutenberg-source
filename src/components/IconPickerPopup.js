/**
 * WordPress dependencies
 */
import { useState, useMemo, useCallback, useEffect } from "@wordpress/element";
import { Modal, SearchControl, Button } from "@wordpress/components";
import { useDebounce } from "@wordpress/compose";
import { __ } from "@wordpress/i18n";

/**
 * Internal dependencies
 */
import GenIcon from "./genicon";
import FaIco from "./faicons";
import Ico from "./svgicons";
import { IcoFlat, IcoCategories } from "./svgiconsnames";

function IconLibraryHeaderMark() {
    return (
<svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="100" fill="white"/>
<path d="M82.7213 77.8268C76.3661 85.8644 68.3895 93.1174 57.85 95.7501C49.577 98.1126 39.8046 97.1101 31.0521 92.8123C23.0406 89.0812 16.5286 82.1768 11.6903 74.793C6.58184 66.3806 3.15582 57.0963 2.25791 47.9341C0.0959498 28.3283 11.7339 10.8234 29.3609 5.76716C34.0335 4.58157 38.8979 3.83186 43.9716 4.03236C55.7839 4.42465 68.3634 7.65888 79.1035 15.0775C86.3914 19.9332 92.9557 26.9596 95.7192 35.1454C97.9945 41.5442 97.4104 48.0649 95.7453 53.8098C94.7515 57.9855 92.8424 61.6992 90.942 65.378C88.5969 69.8066 85.9206 74.0433 82.7213 77.8355V77.8268Z" fill="#191919"/>
<path d="M79.9144 50.0699C79.5483 56.5471 74.7798 61.4115 69.0785 63.0243C65.2689 64.1053 61.0496 63.713 57.4492 61.3767C56.7954 60.9669 54.5985 58.9096 52.9073 57.1225L52.053 56.2071L50.0741 54.0888L48.2783 52.1709L48.1998 52.0924L39.892 42.8867C37.4249 41.2129 34.6963 41.0734 32.3774 41.9539C28.5504 43.3836 25.8218 47.5942 27.2079 52.2842C28.0448 55.0913 30.0411 56.8871 32.3774 57.7066C36.8757 59.2583 42.6642 57.2358 44.0067 51.8832C44.3902 52.0663 47.7988 56.0589 47.9557 56.4861C48.3044 57.4799 45.5323 60.3131 44.6518 61.0454C41.1647 63.9396 36.7449 64.916 32.3687 64.0007C32.0636 63.9396 31.741 63.8612 31.4359 63.774C29.8842 63.3643 28.4022 62.1874 26.7894 62.0392V72.8316H20.8789V47.4547C20.8789 47.167 21.4455 45.3537 21.6112 44.9091C23.1978 40.1842 27.5391 36.6623 32.3687 35.5639C35.8732 34.727 39.6392 35.1977 42.7601 37.3946C43.4749 37.8828 46.2645 40.7334 48.1998 42.9564L48.6096 43.4271L52.1576 47.4198L52.9073 48.2567C55.9846 51.7612 59.2625 56.2246 63.7259 56.7738C65.7396 57.0179 67.5529 56.7302 69.0872 56.0589C74.649 53.7401 76.4797 46.5916 70.3948 42.2503C69.9677 41.9452 69.5405 41.6836 69.0872 41.4744C63.5864 38.7632 57.2313 42.66 56.621 48.9279L50.7367 41.9016V26.0094H56.6472V37.133C58.382 36.7843 59.8291 35.4244 61.4942 34.9362C64.1007 34.1865 66.6898 34.265 69.0959 34.9798C75.451 36.8366 80.3416 43.0872 79.9319 50.0961L79.9144 50.0699Z" fill="white"/>
</svg>
    );
}

function renderIcon(key, size) {
    return (
        <GenIcon
            name={key}
            icon={"fa" === key.substring(0, 2) ? FaIco[key] : Ico[key]}
            size={size}
        />
    );
}

function IconGridItem({ iconEntry, isSelected, isStaged, onClick }) {
    const { key, label } = iconEntry;

    return (
        <button
            type="button"
            className={`pbg-icon-grid-item${isStaged ? " is-staged" : ""}${isSelected && !isStaged ? " is-selected" : ""}`}
            onClick={() => onClick(key)}
            title={label}
            aria-label={label}
            aria-pressed={isSelected || isStaged}
        >
            <span className="pbg-icon-grid-item__icon">
                {renderIcon(key, 26)}
            </span>
            <span className="pbg-icon-grid-item__label">{label}</span>
        </button>
    );
}

function IconPickerPopup({ value, onChange, onClose }) {
    const [searchInput, setSearchInput] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("all");
    const [stagedSelection, setStagedSelection] = useState(value || null);

    useEffect(() => {
        setStagedSelection(value || null);
    }, [value]);

    const debouncedSetQuery = useDebounce(setSearchQuery, 300);

    const filteredIcons = useMemo(() => {
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            return IcoFlat.filter(
                ({ label, key }) =>
                    label.toLowerCase().includes(q) || key.toLowerCase().includes(q),
            );
        }
        if (activeCategory === "all") return IcoFlat;
        return IcoFlat.filter(({ category }) => category === activeCategory);
    }, [searchQuery, activeCategory]);

    const handleCategoryClick = useCallback((cat) => {
        setActiveCategory(cat);
        setSearchInput("");
        setSearchQuery("");
    }, []);

    const handleSearchChange = useCallback((val) => {
        setSearchInput(val);
        debouncedSetQuery(val);
        if (val) setActiveCategory("all");
    }, [debouncedSetQuery]);

    const handleInsert = useCallback(() => {
        if (stagedSelection !== null) {
            onChange(stagedSelection);
        }
        onClose();
    }, [stagedSelection, onChange, onClose]);

    const handleClear = useCallback(() => {
        onChange("");
        onClose();
    }, [onChange, onClose]);

    return (
        <Modal
            title={
                <>
                    <span className="pbg-icon-picker-modal__title-icon">
                        <IconLibraryHeaderMark />
                    </span>
                    {__("Icon Library", "premium-blocks-for-gutenberg")}
                </>
            }
            onRequestClose={onClose}
            className="pbg-icon-picker-modal"
            size="large"
        >
            <div className="pbg-icon-picker-modal__intro" style={{"display":"flex",
                flexDirection:"column",
            }}>
            <div className="pbg-icon-picker-modal__body">
                <nav
                    className="pbg-icon-picker-modal__sidebar"
                    aria-label={__(
                        "Icon categories",
                        "premium-blocks-for-gutenberg",
                    )}
                >
                    <button
                        type="button"
                        className={`pbg-icon-picker-modal__cat-item${activeCategory === "all" ? " is-active" : ""}`}
                        onClick={() => handleCategoryClick("all")}
                    >
                        {__("All Icons", "premium-blocks-for-gutenberg")}
                    </button>
                    {IcoCategories.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            className={`pbg-icon-picker-modal__cat-item${activeCategory === cat ? " is-active" : ""}`}
                            onClick={() => handleCategoryClick(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </nav>

                <div className="pbg-icon-picker-modal__main">
                    <div className="pbg-icon-picker-modal__search">
                        <SearchControl
                            value={searchInput}
                            onChange={handleSearchChange}
                            placeholder={__(
                                "Filter by name\u2026",
                                "premium-blocks-for-gutenberg",
                            )}
                            __nextHasNoMarginBottom={true}
                        />
                    </div>
                    <div
                        className="pbg-icon-picker-modal__grid"
                        role="grid"
                        aria-label={__(
                            "Icon grid",
                            "premium-blocks-for-gutenberg",
                        )}
                    >
                        {filteredIcons.length === 0 ? (
                            <p className="pbg-icon-picker-modal__empty">
                                {__(
                                    "No icons found.",
                                    "premium-blocks-for-gutenberg",
                                )}
                            </p>
                        ) : (
                            filteredIcons.map((entry) => (
                                <div className="pbg-icon-picker-container" key={entry.key} role="gridcell">
                                    <IconGridItem
                                        iconEntry={entry}
                                        isSelected={entry.key === value}
                                        isStaged={entry.key === stagedSelection}
                                        onClick={setStagedSelection}
                                    />
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

            <div className="pbg-icon-picker-modal__footer">
                <div className="pbg-icon-picker-modal__footer-actions">
                    {value && (
                        <Button variant="tertiary" onClick={handleClear}>
                            {__("Clear", "premium-blocks-for-gutenberg")}
                        </Button>
                    )}
                    <Button
                        variant="primary"
                        onClick={handleInsert}
                        disabled={!stagedSelection}
                    >
                        {__("Insert", "premium-blocks-for-gutenberg")}
                    </Button>
                </div>
            </div>
            </div>
        </Modal>
    );
}

export default IconPickerPopup;
