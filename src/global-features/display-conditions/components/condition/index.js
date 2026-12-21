/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { Popover, TextControl } from '@wordpress/components';
import { useState } from '@wordpress/element';
import {
    PBGSortControl,
    PBGAdvancedSelectControl
} from "@pbg/components";
import { DateRange, Calendar } from 'react-date-range';
import { countries } from 'countries-list';
/**
 * Internal dependencies
 */
import { types, typeOptions } from './options';
import PostTypeSelect from '../post-select';
import './style.scss';

const Condition = ({ onChange, onRemove, addCondition, conditions }) => {
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);

    const operatorOptions = [
        { label: __('Is', 'premium-blocks-for-gutenberg'), value: 'is' },
        { label: __('Is not', 'premium-blocks-for-gutenberg'), value: 'is_not' },
    ];

    const countriesOptions = Object.keys(countries).map((key) => ({
        label: countries[key].name,
        value: countries[key].name.toLowerCase(),
    }));

    const locationMethods = [
        { label: __('Old', 'premium-blocks-for-gutenberg'), value: 'old' },
        { label: __('New', 'premium-blocks-for-gutenberg'), value: 'new' }
    ];

    const typesCondition = types;

    const getConditionItemTitle = (conditionItem) => {
        const typeValue = conditionItem.type; // Get the type from the individual condition item

        const typeGroup = typesCondition.find((group) =>
            group.options.some((option) => option.value === typeValue)
        );
        if (!typeGroup) {
            return typesCondition[0].options[0].label;
        }

        const option = typeGroup.options.find((opt) => opt.value === typeValue);

        return option.label;
    };

    const getTypeOptionItem = (type) => {

        const typeOption = typesCondition.find((item) => {
            return item.options.find((option) => option.value === type);
        });

        if (!typeOption) {
            return typesCondition[0].options[0].label;
        }

        const option = typeOption.options.find((option) => option.value === type);

        return option.value;
    };

    const renderItemTitles = () => {
        return conditions.map((item) => getConditionItemTitle(item));
    };

    const removeCondition = (index) => {
        const newConditions = [...conditions];
        newConditions.splice(index, 1);
        onRemove(newConditions);
    };

    const renderItemSettings = () => {
        return conditions.map((value, index) => (
            <div className="pbg-condition__body">
                <div className='pbg-react-select'>
                    <PBGAdvancedSelectControl
                        label={__(
                            "Type",
                            "premium-blocks-for-gutenberg",
                        )}
                        value={getTypeOptionItem(value.type)}
                        onChange={(type) => {
                            onChange(index, {
                                ...value,
                                type: type,
                                value: type === 'date' ? '' : []
                            });
                        }}
                        options={typesCondition}
                        isResponsive={false}
                        isMulti={false}
                        isClearable={false}
                    />
                </div>
                <div className='pbg-react-select'>
                    <PBGAdvancedSelectControl
                        label={__(
                            "Operator",
                            "premium-blocks-for-gutenberg",
                        )}
                        value={(operatorOptions.find((item) => item.value === value.operator)).value || operatorOptions[0].value}
                        onChange={(operator) => {
                            onChange(index, {
                                ...value,
                                operator: operator,
                            });
                        }}
                        options={operatorOptions}
                        isResponsive={false}
                        isMulti={false}
                        isClearable={false}
                    />
                </div>
                {[
                    'browser',
                    'device',
                    'operating_system',
                    'day',
                    'login_status',
                    'return_visitor',
                    'post_format',
                    'static_page',
                    'post_type',
                    'lang',
                    'user_role',
                ].includes(value.type) && (
                        <div className='pbg-react-select'>
                            <PBGAdvancedSelectControl
                                label={__(
                                    "Value",
                                    "premium-blocks-for-gutenberg",
                                )}
                                isMulti={typeOptions[value.type].length > 1 ? true : false}
                                options={typeOptions[value.type]}
                                value={typeOptions[value.type].length > 1 ? (typeOptions[value.type].filter((item) => value.value.includes(item.value)))?.map((item) => item.value) : (typeOptions[value.type].find((item) => item.value === value.value))?.value}
                                onChange={(conditionValue) => {
                                    onChange(index, {
                                        ...value,
                                        value: typeOptions[value.type].length > 1 ? (conditionValue == undefined ? [] : Object.values(conditionValue)).map((item) => item) : conditionValue,
                                    });
                                }}
                                isResponsive={false}
                            />
                        </div>
                    )}
                {value.type === 'post' && (
                    <div className='pbg-react-select'>
                        <div className='pbg-react-select__label'>
                            {__('Value', 'premium-blocks-for-gutenberg')}
                        </div>
                        <PostTypeSelect
                            postType={'post'}
                            value={value.value}
                            onChange={(conditionValue) => {
                                onChange(index, {
                                    ...value,
                                    value: conditionValue,
                                });
                            }}
                        />
                    </div>
                )}
                {value.type === 'page' && (
                    <div className='pbg-react-select'>
                        <div className='pbg-react-select__label'>
                            {__('Value', 'premium-blocks-for-gutenberg')}
                        </div>
                        <PostTypeSelect
                            postType={'page'}
                            value={value.value}
                            onChange={(conditionValue) => {
                                onChange(index, {
                                    ...value,
                                    value: conditionValue,
                                });
                            }}
                        />
                    </div>
                )}
                {value.type === 'date' && (
                    <div className='pbg-react-select'>
                        <div className='pbg-react-select__label'>
                            {__('Value', 'premium-blocks-for-gutenberg')}
                        </div>
                        <div className='pbg-react-select__date-range-value' onClick={() => setIsPopoverOpen(true)}>
                            <TextControl
                                readOnly
                                value={value.value ? new Date(value.value || Date.now()).toLocaleDateString() : ''}
                                style={{ cursor: 'pointer' }}
                            />
                        </div>
                        {isPopoverOpen && (
                            <Popover
                                className='pbg-react-select__date-range-popover'
                                onClose={() => setIsPopoverOpen(false)}
                            >
                                <Calendar
                                    date={new Date(value.value || Date.now())}
                                    onChange={(date) => {
                                        const d = new Date(date.getTime());
                                        const dateValue = `${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}/${d.getFullYear()}`;
                                        onChange(index, {
                                            ...value,
                                            value: date.getTime(),
                                            dateValue
                                        });
                                    }}
                                />
                            </Popover>
                        )}
                    </div>
                )}
                {value.type === 'date_range' && (
                    <div className='pbg-react-select'>
                        <div className='pbg-react-select__label'>
                            {__('Value', 'premium-blocks-for-gutenberg')}
                        </div>
                        <div className='pbg-react-select__date-range-value' onClick={() => setIsPopoverOpen(true)}>
                            <TextControl
                                readOnly
                                value={value.value.map((date) => { const d = new Date(date); return `${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}/${d.getFullYear()}`; }).join(' - ')}
                                style={{ cursor: 'pointer' }}
                            />
                        </div>
                        {isPopoverOpen && (
                            <Popover
                                className='pbg-react-select__date-range-popover'
                                onClose={() => setIsPopoverOpen(false)}
                            >
                                <DateRange
                                    ranges={[{
                                        startDate: new Date(value.value[0] || Date.now()),
                                        endDate: new Date(value.value[1] || Date.now()),
                                        key: 'selection',
                                    }]}
                                    onChange={(item) => {
                                        onChange(index, {
                                            ...value,
                                            value: [item.selection.startDate, item.selection.endDate].map((date) => date.getTime()),
                                            dateValue: [item.selection.startDate, item.selection.endDate].map((date) => {
                                                const d = new Date(date.getTime());
                                                return `${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}/${d.getFullYear()}`;
                                            })
                                        });
                                    }}
                                />
                            </Popover>
                        )}
                    </div>
                )}
                {value.type === 'time_range' && (
                    <div className='pbg-react-select'>
                        <div className='pbg-react-select__label'>
                            {__('Value', 'premium-blocks-for-gutenberg')}
                        </div>
                        <div className='pbg-react-select__date-range-value' onClick={() => setIsPopoverOpen(true)}>
                            <TextControl
                                readOnly
                                value={value.value.join(' - ')}
                                style={{ cursor: 'pointer' }}
                            />
                        </div>
                        {isPopoverOpen && (
                            <Popover
                                className='pbg-react-select__date-range-popover'
                                onClose={() => setIsPopoverOpen(false)}
                            >
                                <div
                                    className='pbg-react-select__date-range-popover__time-range'
                                    style={{
                                        minWidth: '300px',
                                        padding: '10px',
                                    }}
                                >
                                    <TextControl
                                        label={__('Start Time', 'premium-blocks-for-gutenberg')}
                                        type='time'
                                        value={value.value[0]}
                                        onChange={(time) => {
                                            onChange(index, {
                                                ...value,
                                                value: [time, value.value[1]],
                                            });
                                        }}
                                        style={{ marginBottom: '10px' }}
                                    />
                                    <TextControl
                                        label={__('End Time', 'premium-blocks-for-gutenberg')}
                                        type='time'
                                        value={value.value[1]}
                                        onChange={(time) => {
                                            onChange(index, {
                                                ...value,
                                                value: [value.value[0], time],
                                            });
                                        }}
                                    />
                                </div>
                            </Popover>
                        )}
                    </div>
                )}
                {[
                    'date',
                    'day',
                    'date_range',
                    'time_range'
                ].includes(value.type) && (
                        <div className='pbg-react-select'>
                            <PBGAdvancedSelectControl
                                label={__(
                                    "Timezone",
                                    "premium-blocks-for-gutenberg",
                                )}
                                options={typeOptions['time_zone']}
                                value={typeOptions['time_zone'].find((item) => item.value === value.time_zone)?.value || typeOptions['time_zone'][0].value}
                                onChange={(item) => {
                                    onChange(index, {
                                        ...value,
                                        time_zone: item,
                                    });
                                }}
                                isResponsive={false}
                            />
                        </div>
                    )}
                {value.type === 'ip_location' && (
                    <>
                        <p className='pbg-condition__notice' role='note'>
                            {__(
                                "Country detection is temporarily unavailable. This condition currently never matches. Your saved settings are kept.",
                                "premium-blocks-for-gutenberg",
                            )}
                        </p>
                        <div className='pbg-react-select'>
                            <PBGAdvancedSelectControl
                                label={__(
                                    "Value",
                                    "premium-blocks-for-gutenberg",
                                )}
                                isMulti={true}
                                options={countriesOptions}
                                value={countriesOptions.filter((item) => value.value.includes(item.value)).map((item) => item.value)}
                                onChange={(conditionValue) => {
                                    onChange(index, {
                                        ...value,
                                        value: conditionValue.map((item) => item),
                                    });
                                }}
                                isResponsive={false}
                            />
                        </div>
                        <div className='pbg-react-select'>
                            <PBGAdvancedSelectControl
                                label={__(
                                    "Location Detect Method",
                                    "premium-blocks-for-gutenberg",
                                )}
                                options={locationMethods}
                                value={locationMethods.find((item) => item.value === value.method)?.value}
                                onChange={(method) => {
                                    onChange(index, {
                                        ...value,
                                        method,
                                    });
                                }}
                                isResponsive={false}
                            />
                        </div>
                    </>
                )}
            </div>
        ))
    }

    return (

        <PBGSortControl
            label={__(
                "Conditions",
                "premium-blocks-for-gutenberg",
            )}
            items={conditions}
            onDeleteItem={removeCondition}
            onSortEnd={(sorted) =>
                setAttributes({
                    conditions: sorted,
                })
            }
            itemTitle={renderItemTitles()}
            itemSettings={renderItemSettings()}
            onAddItem={addCondition}
            showDrag={false}
            showDuplicate={false}
            showIconsOnSingleItem={true}
        />
    )
};

export default Condition;