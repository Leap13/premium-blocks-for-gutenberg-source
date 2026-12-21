/**
 * External dependencies
 */
import {
    DndContext,
    closestCenter,
    PointerSensor,
    useSensor,
    useSensors,
} from "@dnd-kit/core";
import {
    useSortable,
    arrayMove,
    SortableContext,
    verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

/**
 * Wordpress dependencies
 */
import { __ } from "@wordpress/i18n";
import { useState, useEffect } from "@wordpress/element";

/**
 * Internal dependencies
 */
import Icons from "./icons";

const SortableItem = ({
    items,
    item,
    index,
    itemTitle,
    itemSettings,
    onDuplicateItem,
    onDeleteItem,
    editableItem,
    setEditableItem,
    showDrag,
    showDelete,
    showDuplicate,
    showIconsOnSingleItem,
}) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        setActivatorNodeRef,
    } = useSortable({ id: index });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            className="pbg-repeater-row-wrapper"
        >
            <div className="pbg-repeater-row-inner">
                <div className="pbg-repeater-row-tools">
                    <span
                        className="pbg-repeater-item-title"
                        onClick={() =>
                            itemSettings ? handleEditableItem(index) : null
                        }
                    >
                        {itemTitle || `Item #${index + 1}`}
                    </span>

                    {showIconsOnSingleItem || items.length != 1 ? (
                        <div className="pbg-repeater-row-item-actions">
                            {showDrag && (
                                <button
                                    ref={setActivatorNodeRef}
                                    {...listeners}
                                    className="pbg-repeater-item-drag is-tertiary"
                                >
                                    {Icons.drag}
                                </button>
                            )}
                            {showDuplicate && (
                                <button
                                    className="pbg-repeater-item-duplicate is-tertiary"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onDuplicateItem(index, item);
                                    }}
                                >
                                    {Icons.duplicate}
                                </button>
                            )}
                            {showDelete && (
                                <button
                                    className="pbg-repeater-item-remove is-tertiary"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onDeleteItem(index, item);
                                    }}
                                >
                                    {Icons.delete}
                                </button>
                            )}
                        </div>
                    ) : (
                        ""
                    )}
                </div>

                <div
                    className={`pbg-repeater-row-controls ${editableItem === index ? "editable" : ""
                        }`}
                >
                    {itemSettings}
                </div>
            </div>
        </div>
    );

    function handleEditableItem(index) {
        let clickedItem = editableItem === index ? null : index;
        setEditableItem(clickedItem);
    }
};

const SortableList = ({
    items,
    itemTitle,
    itemSettings,
    onSortEnd,
    onDuplicate,
    onDeleteItem,
    showDrag,
    showDelete,
    showDuplicate,
    showIconsOnSingleItem,
    editableItem,
    setEditableItem,
}) => {
    const sensors = useSensors(useSensor(PointerSensor));

    const [processedItems, setProcessedItems] = useState([]);

    const itemIds = processedItems.map((item) => item.id);

    useEffect(() => {
        setProcessedItems(
            (items || []).map((item, index) => ({
                ...item,
                id: index,
            })),
        );
    }, [items]);

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
        >
            <SortableContext
                items={itemIds}
                strategy={verticalListSortingStrategy}
            >
                {processedItems.map((item, index) => (
                    <SortableItem
                        key={item.id}
                        index={item.id}
                        items={processedItems}
                        item={item}
                        onDeleteItem={onDeleteItem}
                        onDuplicateItem={handleDuplication}
                        itemTitle={itemTitle ? itemTitle[index] : ""}
                        itemSettings={itemSettings ? itemSettings[index] : ""}
                        editableItem={editableItem}
                        setEditableItem={setEditableItem}
                        showDrag={showDrag}
                        showDelete={showDelete}
                        showDuplicate={showDuplicate}
                        showIconsOnSingleItem={showIconsOnSingleItem}
                    />
                ))}
            </SortableContext>
        </DndContext>
    );

    function handleDragStart() {
        setEditableItem(null);
    }

    function handleDragEnd(event) {
        const { active, over } = event;

        if (active.id !== over.id) {
            const oldIndex = processedItems.findIndex(
                (item) => item.id === active.id,
            );
            const newIndex = processedItems.findIndex(
                (item) => item.id === over.id,
            );
            const sortedArray = arrayMove(processedItems, oldIndex, newIndex);
            setProcessedItems(sortedArray);
            onSortEnd(sortedArray);
        }
    }

    function handleDuplication(index, item) {
        const newItem = { ...item, id: processedItems.length };

        const newItems = [
            ...processedItems.slice(0, index + 1),
            newItem,
            ...processedItems.slice(index + 1),
        ];

        setProcessedItems(newItems);
        onDuplicate(newItems);
    }
};

export default function PBGSortControl({
    label,
    items,
    itemTitle,
    itemSettings,
    onSortEnd = () => { },
    onDuplicate = () => { },
    onDeleteItem = () => { },
    onAddItem = () => { },
    hasAddButton = true,
    AddButtonText = __("Add New Item", "premium-blocks-for-gutenberg"),
    showDrag = true,
    showDelete = true,
    showDuplicate = true,
    showIconsOnSingleItem = false,
}) {
    const [editableItem, setEditableItem] = useState(null);

    return (
        <div className="pbg-sort-control premium-blocks__base-control">
            {label ? (
                <label className="pbg-repeater-label">{label}</label>
            ) : null}
            <SortableList
                items={items}
                onDeleteItem={onDeleteItem}
                onDuplicate={onDuplicate}
                onSortEnd={(sorted) => {
                    onSortEnd(sorted);
                }}
                itemTitle={itemTitle}
                itemSettings={itemSettings}
                showDrag={showDrag}
                showDelete={showDelete}
                showDuplicate={showDuplicate}
                showIconsOnSingleItem={showIconsOnSingleItem}
                editableItem={editableItem}
                setEditableItem={setEditableItem}
            />

            {hasAddButton ? (
                <div className="pbg-repeater-btn__wrap">
                    <button className={"pbg-repeater-btn"} onClick={() => { onAddItem(); setEditableItem(items.length); }}>
                        <i className="dashicons dashicons-plus pbg-repeater__icon" />
                        <span>{AddButtonText}</span>
                    </button>
                </div>
            ) : null}
        </div>
    );
}