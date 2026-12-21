import { useEffect, useRef } from "@wordpress/element";
import { useSelect, useDispatch } from "@wordpress/data";
import { generateBlockId } from "../HelperFunction";

/**
 * Custom hook to generate and manage a unique block ID using an Elite Redux Registry.
 *
 * @param {Object} props - Block properties.
 * @param {string} prefix - Prefix for the generated ID.
 * @param {string} idKey - Attribute key for the block ID.
 */
const useBlockId = (props, prefix = "premium-block", idKey = "blockId") => {
    const { attributes, setAttributes, clientId } = props;
    const blockId = attributes[idKey];
    const { addUniqueID, removeUniqueID } = useDispatch("pbg/data");

    // O(1) Registry Lookup: Check if this blockId is already claimed by another clientId.
    const isDuplicate = useSelect(
        (select) => {
            if (!blockId) return false;
            const registeredClientId = select("pbg/data").getUniqueID(blockId);
            return registeredClientId && registeredClientId !== clientId;
        },
        [blockId, clientId]
    );

    // Keeping track of the registered ID to handle cleanup correctly.
    const registeredId = useRef(null);

    const hasClassMigrate = Object.prototype.hasOwnProperty.call(
        attributes,
        "classMigrate"
    );

    useEffect(() => {
        if (!blockId || isDuplicate) {
            const uniqueId = prefix
                ? `${prefix}-${generateBlockId(clientId)}`
                : generateBlockId(clientId);

            const newAttributes = {
                [idKey]: uniqueId,
            };

            if (hasClassMigrate && !attributes.classMigrate) {
                newAttributes.classMigrate = true;
            }

            setAttributes(newAttributes);
        }
  
    }, [
        blockId,
        isDuplicate,
        clientId,
        prefix,
        idKey,
        hasClassMigrate,
        attributes.classMigrate,
    ]);

    // Manage Registry Registration and Cleanup
    useEffect(() => {
        if (blockId && !isDuplicate) {
            // Unregister old ID if it changed
            if (registeredId.current && registeredId.current !== blockId) {
                removeUniqueID(registeredId.current);
            }

            // Register new ID
            addUniqueID(blockId, clientId);
            registeredId.current = blockId;
        }

        return () => {
            if (registeredId.current) {
                removeUniqueID(registeredId.current);
            }
        };
    }, [blockId, isDuplicate, clientId]);
};

export default useBlockId;