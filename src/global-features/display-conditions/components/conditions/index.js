/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';

/**
 * Internal dependencies
 */
import Condition from '../condition';

const Conditions = ({ conditions, onChange }) => {
    const [currentConition, setCurrentCondition] = useState(null);

    const addCondition = () => {
        const newConditions = [...conditions];
        newConditions.push({
            type: 'browser',
            operator: 'is',
            value: [],
        });
        onChange(newConditions);
        setCurrentCondition(newConditions.length - 1);
    };

    const removeCondition = (newConditions) => {
        onChange(newConditions);
    };

    const updateCondition = (index, value) => {
        const newConditions = [...conditions];
        newConditions[index] = value;
        onChange(newConditions);
    };

    return (
        <Condition
            conditions={conditions}
            onChange={(index, value) => updateCondition(index, value)}
            onRemove={removeCondition}
            addCondition={addCondition}
        />
    );
};

export default Conditions;