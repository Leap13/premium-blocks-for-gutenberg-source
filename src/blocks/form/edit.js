/**
 * External dependencies
 */
import classnames from "classnames";
import { Fragment } from "react";

/**
 * WordPress dependencies
 */
import {
    SelectControl,
    ToggleControl,
    TextControl,
    TextareaControl,
    CheckboxControl,
} from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import {
    InspectorControls,
    RichText,
    useBlockProps,
    InnerBlocks,
} from "@wordpress/block-editor";
import { useEffect, useState } from "@wordpress/element";
import { compose } from "@wordpress/compose";
/**
 * PBG dependencies
 */
import {
    InspectorTabs,
    InspectorTab,
    PremiumBorder,
    MultiButtonsControl as ResponsiveRadioControl,
    RadioComponent,
    SpacingComponent as SpacingControl,
    AdvancedColorControl as AdvancedPopColorControl,
    InsideTabs,
    InsideTab,
    PremiumBackgroundControl,
    Icons,
    IconControls,
    BlockContent,
    PBGPresets,
    addPreviewType,
    AdvancedPanel,
    PBGTypoControl,
    useBlockId,
} from "@pbg/components";
import {
    gradientBackground,
    borderCss,
    paddingCss,
    marginCss,
    generateCss,
    getBorderCss,
    getMarginCss,
    getPaddingCss,
    getBackgroundCss,
    handleResponsiveSingleValue,
    handleResponsiveMultiValue,
    getTypoCss,
} from "@pbg/helpers";

/**
 * Internal dependencies
 */
import { buttonsPresets, formPresets } from "./presets";

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/developers/block-api/block-edit-save/#edit
 *
 * @return {WPElement} Element to render.
 */

function Edit(props) {
    const { attributes, setAttributes, className, clientId } = props;
    const {
        blockId,
        align,
        successMessage,
        errorMessage,
        buttonText,
        buttonAlign,
        toEmail,
        fromName,
        subject,
        ccEmail,
        bccEmail,
        submitActions,
        mailchimpListId,
        mailchimpApiKey,
        mailchimpApiKeyType,
        mailchimpEmailField,
        mailchimpFirstNameField,
        mailchimpLastNameField,
        mailchimpMappedFields,
        mailerliteApiTokenType,
        mailerliteApiToken,
        mailerliteGroupId,
        mailerliteEmailField,
        mailerliteNameField,
        redirectURL,
        enableRecaptcha,
        recaptchaVersion,
        recaptchaV2SiteKey,
        recaptchaV3SiteKey,
        labelsTypography,
        labelsColors,
        inputsTypography,
        inputsColors,
        inputsBorder,
        inputsPadding,
        inputsMargin,
        radioColors,
        radioBorder,
        checkboxColors,
        checkboxBorder,
        buttonSize,
        buttonBackgroundOptions,
        buttonBackgroundPresets,
        buttonTypography,
        buttonColors,
        buttonBorder,
        buttonPadding,
        buttonMargin,
        fluentCRMListIds,
        fluentCRMEmailField,
        fluentCRMFirstNameField,
        fluentCRMLastNameField,
        fluentCRMTags,
        iconSize,
        iconMargin,
        iconPadding,
        iconBorder,
        borderHoverColor,
        imgWidth,
        iconTypeSelect,
        iconBG,
        iconColor,
        iconHoverBG,
        iconHoverColor,
    } = attributes;

    const BUTTON_SIZE = [
        {
            value: "sm",
            label: __("Small", "premium-blocks-for-gutenberg"),
        },
        {
            value: "md",
            label: __("Medium", "premium-blocks-for-gutenberg"),
        },
        {
            value: "lg",
            label: __("Large", "premium-blocks-for-gutenberg"),
        },
        {
            value: "block",
            label: __("Block", "premium-blocks-for-gutenberg"),
        },
    ];

    const TEMPLATE = [
        [
            "premium/form-name",
            { label: __("Name", "premium-blocks-for-gutenberg") },
        ],
        ["premium/form-email"],
        [
            "premium/form-textarea",
            { label: __("Message", "premium-blocks-for-gutenberg") },
        ],
    ];

    const {
        recaptcha,
        mailchimp,
        mailerlite,
        fluentCRM,
        admin_url,
        ajaxurl,
        nonce,
    } = PremiumBlocksSettings;
    const [mailchimpLists, setMailchimpLists] = useState(
        mailchimp?.lists || [],
    );

    const [listMergeFields, setListMergeFields] = useState([]);

    const [mailerliteGroups, setMailerliteGroups] = useState(
        mailerlite?.groups || [],
    );

    const getInnerBlocks = (innerBlockName) => {
        const innerBlocks = wp.data
            .select("core/block-editor")
            .getBlocks(clientId);
        const allBlocks = [];

        // Map inner blocks and recursively check for inner blocks.
        const mapInnerBlocks = (blocks) => {
            blocks.forEach((block) => {
                if (block.name === innerBlockName) {
                    allBlocks.push(block);
                }

                if (block.innerBlocks.length) {
                    mapInnerBlocks(block.innerBlocks);
                }
            });
        };

        mapInnerBlocks(innerBlocks);

        return allBlocks;
    };

    const getNestedBlocks = (blocks) => {
        let result = [];

        blocks.forEach((block) => {
            if (block.name.startsWith("premium/form-")) {
                result.push({
                    label: block.attributes.label,
                    value: block.attributes.name,
                });
            }

            if (block.innerBlocks && block.innerBlocks.length > 0) {
                result = result.concat(getNestedBlocks(block.innerBlocks));
            }
        });

        return result;
    };

    const innerBlocksOptions = getNestedBlocks(
        wp.data.select("core/block-editor").getBlocks(clientId),
    );

    const emailBlocks = getInnerBlocks("premium/form-email");
    const nameBlocks = getInnerBlocks("premium/form-name");

    const emailBlocksOptions = emailBlocks.map((block) => {
        const { attributes } = block;
        const { label, name } = attributes;
        return {
            label,
            value: name,
        };
    });

    const nameBlocksOptions = nameBlocks.map((block) => {
        const { attributes } = block;
        const { label, name } = attributes;
        return {
            label,
            value: name,
        };
    });

    const handleMergeFieldChange = (index, newValue) => {
        setAttributes({
            mailchimpMappedFields: mailchimpMappedFields.map((field, i) => {
                if (i === index) {
                    return { ...field, field_name: newValue };
                }
                return field;
            }),
        });
    };

    useBlockId(props, "premium-form");

    useEffect(() => {
        const updates = {};

        if (
            recaptcha.v2SiteKey &&
            recaptchaV2SiteKey !== recaptcha.v2SiteKey
        ) {
            updates.recaptchaV2SiteKey = recaptcha.v2SiteKey;
        }

        if (
            recaptcha.v3SiteKey &&
            recaptchaV3SiteKey !== recaptcha.v3SiteKey
        ) {
            updates.recaptchaV3SiteKey = recaptcha.v3SiteKey;
        }

        if (Object.keys(updates).length > 0) {
            setAttributes(updates);
        }
    }, [recaptcha.v2SiteKey, recaptcha.v3SiteKey]);

    // Set mailchimp lists.
    useEffect(() => {
        const fetchLists = async () => {
            if (mailchimpApiKeyType !== "custom") {
                setMailchimpLists(mailchimp?.lists || []);
                return;
            }
            // Check key length.

            if (mailchimpApiKey?.length < 32) {
                setMailchimpLists([]);
                return;
            }
            if (mailchimpApiKey !== mailchimp.apiKey) {
                const body = new FormData();
                body.append("action", "premium_blocks_get_mailchimp_lists");
                body.append("nonce", nonce);
                body.append("api_key", mailchimpApiKey);
                const response = await fetch(ajaxurl, {
                    method: "POST",
                    body,
                });
                if (response.status === 200) {
                    const { success, data } = await response.json();
                    if (success && data.mailchimp_lists) {
                        setMailchimpLists(data.mailchimp_lists);
                    }
                }
            } else {
                setMailchimpLists(mailchimp?.lists || []);
            }
        };

        if (submitActions?.mailchimp) {
            fetchLists();
        }
    }, [mailchimpApiKey, submitActions, mailchimpApiKeyType]);

    useEffect(() => {
        if (submitActions?.mailchimp && mailchimpListId) {
            const fetchFields = async () => {
                const body = new FormData();
                body.append(
                    "action",
                    "pbg_editor_get_mailchimp_list_merge_fields",
                );
                body.append("nonce", nonce);
                body.append(
                    "api_key",
                    mailchimpApiKeyType === "custom"
                        ? mailchimpApiKey
                        : mailchimp.apiKey,
                );
                body.append("list_id", mailchimpListId);
                const response = await fetch(ajaxurl, {
                    method: "POST",
                    body,
                });

                if (response.status === 200) {
                    const { success, data } = await response.json();
                    if (success && data.list_merge_fields) {
                        setListMergeFields(data.list_merge_fields);
                    }
                }
            };

            fetchFields();
        } else {
            setListMergeFields([]);
        }
    }, [mailchimpListId]);

    useEffect(() => {
        if (mailchimpMappedFields.length === 0) {
            const newMappedFields = listMergeFields.map((field) => {
                if (field.tag === "FNAME" || field.name === "First Name") {
                    return {
                        field_name: mailchimpFirstNameField || "",
                        field_tag: field.tag,
                    };
                }

                if (field.tag === "LNAME" || field.name === "Last Name") {
                    return {
                        field_name: mailchimpLastNameField || "",
                        field_tag: field.tag,
                    };
                }

                return {
                    field_name: "",
                    field_tag: field.tag,
                };
            }, {});

            setAttributes({
                mailchimpMappedFields: newMappedFields,
            });
        }
    }, [listMergeFields]);

    // Set mailerlite groups.
    useEffect(() => {
        const fetchGroups = async () => {
            if (
                !mailerliteApiToken ||
                !submitActions?.mailerlite ||
                mailerliteApiTokenType !== "custom"
            ) {
                return;
            }
            // Check key length.
            if (mailerliteApiToken.length < 32) {
                return;
            }
            if (mailerliteApiToken !== mailerlite.apiToken) {
                const response = await fetch(ajaxurl, {
                    method: "POST",
                    body: JSON.stringify({
                        action: "premium_blocks_get_mailerlite_groups",
                        nonce,
                        mailerliteApiToken,
                    }),
                });
                if (response.status === 200) {
                    const { success, data } = await response.json();
                    if (success && data.groups) {
                        setMailerliteGroups(data.groups);
                    }
                }
            }
        };

        fetchGroups();
    }, [mailerliteApiToken, submitActions]);

    // Load styles.
    const loadStyles = () => {
        const styles = {};

        // Align styles.
        const alignValue = handleResponsiveSingleValue(props.deviceType, align);
        const justifyValue =
            alignValue === "left"
                ? "flex-start"
                : alignValue === "right"
                    ? "flex-end"
                    : "center";

        styles[`.${blockId}.premium-form *`] = {
            "text-align": `${alignValue} !important`,
            "justify-content": `${justifyValue} !important`,
        };

        // Labels styles.
        styles[`.${blockId}.premium-form .premium-form-input-label`] = {
            ...getTypoCss(labelsTypography, props.deviceType),
            color: labelsColors.text,
        };

        // Labels hover styles.
        styles[`.${blockId}.premium-form .premium-form-input-label:hover`] = {
            color: labelsColors.textHover,
        };

        styles[`.${blockId}.premium-form .premium-button:hover`] = {
            "background-color": `${buttonColors.backgroundHover} !important`,
            "border-color": `${buttonColors.borderHover} !important`,
            color: `${buttonColors.textHover} !important`,
        };

        // Inputs styles.

        styles[`.${blockId}.premium-form .premium-form-input`] = {
            color: inputsColors.text,
            "background-color": inputsColors.background,
            ...getBorderCss(inputsBorder, props.deviceType),
            ...getMarginCss(inputsMargin, props.deviceType),
            ...getPaddingCss(inputsPadding, props.deviceType),
            padding: `${handleResponsiveMultiValue(
                props.deviceType,
                inputsPadding,
            )} !important`,
            ...getTypoCss(inputsTypography, props.deviceType),
        };

        styles[
            `.${blockId}.premium-form .premium-form-input__icon-wrap + .premium-form-input:not(textarea)`
        ] = {
            ...(handleResponsiveSingleValue(props.deviceType, iconSize)
                ? {
                    height: `${iconSize[props.deviceType]}${iconSize.unit[props.deviceType]
                        }`,
                    "padding-left": `${15 + Number(iconSize[props.deviceType])
                        }${iconSize.unit[props.deviceType]}`,
                }
                : {
                    height: "auto",
                    "padding-left": "",
                }),
        };
        styles[
            `.${blockId}.premium-form .premium-form-input__icon-wrap + .premium-form-input:is(textarea)`
        ] = {
            ...(handleResponsiveSingleValue(props.deviceType, iconSize)
                ? {
                    height: `${50 + Number(iconSize[props.deviceType])}${iconSize.unit[props.deviceType]
                        }`,
                    "padding-left": `${15 + Number(iconSize[props.deviceType])
                        }${iconSize.unit[props.deviceType]}`,
                }
                : {
                    height: "auto",
                    "padding-left": "",
                }),
        };

        // Inputs placeholder styles.
        styles[`.${blockId}.premium-form .premium-form-input::placeholder`] = {
            color: inputsColors.placeholder,
        };

        // Inputs hover styles.
        styles[`.${blockId}.premium-form .premium-form-input:hover`] = {
            color: inputsColors.textHover,
            "background-color": inputsColors.hoverBackground,
            "border-color": inputsColors.borderHover,
        };

        // Inputs placeholder hover styles.
        styles[
            `.${blockId}.premium-form .premium-form-input:hover::placeholder`
        ] = {
            color: inputsColors.placeholderHover,
        };

        // Inputs focus styles.
        styles[`.${blockId}.premium-form .premium-form-input:focus`] = {
            color: inputsColors.textFocus,
            "background-color": inputsColors.focusBackground,
            "border-color": inputsColors.borderFocus,
        };

        // Inputs placeholder focus styles.
        styles[
            `.${blockId}.premium-form .premium-form-input:focus::placeholder`
        ] = {
            color: inputsColors.placeholderFocus,
        };

        // Radio styles.
        styles[
            `.${blockId}.premium-form .premium-radio-item .premium-radio-item-input-wrap .premium-radio-item-input-checkmark`
        ] = {
            ...getBorderCss(radioBorder, props.deviceType),
            "background-color": radioColors?.background,
        };

        styles[
            `.${blockId}.premium-form .premium-form-radio-item .premium-radio-item-input-wrap .premium-radio-item-input-checkmark:after`
        ] = {
            "background-color": radioColors?.element,
        };

        styles[
            `.${blockId}.premium-form .premium-radio-item .premium-radio-item-input-wrap input:focus ~ .premium-radio-item-input-checkmark, .${blockId}.premium-form .premium-radio-item .premium-radio-item-input-wrap input:checked ~ .premium-radio-item-input-checkmark`
        ] = {
            "background-color": radioColors?.focusBackground,
        };
        styles[
            `.${blockId}.premium-form .premium-radio-item .premium-radio-item-input-wrap input:focus ~ .premium-radio-item-input-checkmark:after, .${blockId}.premium-form .premium-radio-item .premium-radio-item-input-wrap input:checked ~ .premium-radio-item-input-checkmark:after`
        ] = {
            "background-color": radioColors?.elementFocus,
        };

        // Checkbox styles.
        styles[
            `.${blockId}.premium-form .premium-checkbox-item .premium-checkbox-item-input-wrap .premium-checkbox-item-input-checkmark`
        ] = {
            ...getBorderCss(checkboxBorder, props.deviceType),
            "background-color": checkboxColors?.background,
        };
        styles[
            `.${blockId}.premium-form .premium-form-checkbox-item .premium-checkbox-item-input-wrap .premium-checkbox-item-input-checkmark:after`
        ] = {
            "border-color": checkboxColors?.element,
        };

        styles[
            `.${blockId}.premium-form .premium-checkbox-item .premium-checkbox-item-input-wrap input:checked ~ .premium-checkbox-item-input-checkmark`
        ] = {
            "background-color": checkboxColors?.focusBackground,
        };
        styles[
            `.${blockId}.premium-form .premium-checkbox-item .premium-checkbox-item-input-wrap input:checked ~ .premium-checkbox-item-input-checkmark:after`
        ] = {
            "border-color": checkboxColors?.elementFocus,
        };

        styles[`.${blockId} .premium-form-submit-wrap`] = {
            "justify-content":
                handleResponsiveSingleValue(props.deviceType, buttonAlign) +
                " !important",
        };

        styles[`.${blockId} .premium-form-submit-wrap .wp-block-button__link`] =
        {
            "justify-content":
                handleResponsiveSingleValue(props.deviceType, buttonAlign) +
                " !important",
        };

        styles[
            ` .${blockId} .premium-form-input__content-icon .premium-form-input-icon:not(.icon-type-fe) svg`
        ] = {
            fill: `${iconColor}`,
            color: iconColor,
        };
        styles[
            ` .${blockId} .premium-form-input__content-icon .premium-form-input-icon `
        ] = {
            fill: `${iconColor}`,
            color: iconColor,
        };
        styles[
            ` .${blockId} .premium-form-input__content-icon .premium-form-input-icon svg`
        ] = {
            width: `${handleResponsiveSingleValue(
                props.deviceType,
                iconSize,
            )}!important`,
            height: `${handleResponsiveSingleValue(
                props.deviceType,
                iconSize,
            )} !important`,
            ...getBorderCss(iconBorder, props.deviceType),
            ...getPaddingCss(iconPadding, props.deviceType),
            ...getMarginCss(iconMargin, props.deviceType),
        };
        styles[
            ` .${blockId} .premium-form-input-wrap:hover .premium-form-input-icon`
        ] = {
            fill: `${iconHoverColor}`,
            color: iconHoverColor,
        };

        styles[
            ` .${blockId} .premium-form-input-wrap:hover .premium-form-input-icon:not(.icon-type-fe) svg *`
        ] = {
            fill: `${iconHoverColor}`,
            color: iconHoverColor,
        };

        styles[`.${blockId} .premium-form-input__icon-wrap img`] = {
            overflow: "hidden",
            width: `${handleResponsiveSingleValue(
                props.deviceType,
                iconSize,
            )} !important`,
            ...getBorderCss(iconBorder, props.deviceType),
            ...getPaddingCss(iconPadding, props.deviceType),
            ...getMarginCss(iconMargin, props.deviceType),
        };
        styles[
            ` .${blockId} .premium-form-input__icon-wrap .premium-form-input-svg-class svg`
        ] = {
            width: `${handleResponsiveSingleValue(
                props.deviceType,
                iconSize,
            )} !important`,
            height: `${handleResponsiveSingleValue(
                props.deviceType,
                iconSize,
            )}!important`,
            fill: `${iconColor}`,
            color: iconColor,
            ...getBackgroundCss(iconBG, props.deviceType),
            ...getBorderCss(iconBorder, props.deviceType),
            ...getPaddingCss(iconPadding, props.deviceType),
            ...getMarginCss(iconMargin, props.deviceType),
        };
        styles[
            `.${blockId} .premium-form-input-wrap:hover .premium-form-input-svg-class svg, .${blockId} .premium-form-input-wrap:hover .premium-form-input-svg-class svg *`
        ] = {
            fill: `${iconHoverColor}`,
            color: iconHoverColor,
        };

        styles[
            ` .${blockId} .premium-form-input__icon-wrap .premium-lottie-animation svg`
        ] = {
            width: `${handleResponsiveSingleValue(
                props.deviceType,
                iconSize,
            )} !important`,
            height: `${handleResponsiveSingleValue(
                props.deviceType,
                iconSize,
            )}!important`,
            ...getBackgroundCss(iconBG, props.deviceType),
            ...getBorderCss(iconBorder, props.deviceType),
            ...getPaddingCss(iconPadding, props.deviceType),
            ...getMarginCss(iconMargin, props.deviceType),
        };

        return generateCss(styles);
    };
    return (
        <Fragment>
            <InspectorControls key={"inspector"}>
                <InspectorTabs tabs={["layout", "style", "advance"]}>
                    <InspectorTab key={"layout"}>
                        <AdvancedPanel
                            title={__(
                                "General",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-form-settings"}
                        >
                            <PBGPresets
                                setAttributes={setAttributes}
                                presets={formPresets}
                                presetInputType="radioImage"
                                className="premium-form-presets"
                            />
                            <ResponsiveRadioControl
                                label={__(
                                    "Alignment",
                                    "premium-blocks-for-gutenberg",
                                )}
                                choices={[
                                    {
                                        value: "left",
                                        label: __(
                                            "Left",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                        icon: Icons.alignLeft,
                                    },
                                    {
                                        value: "center",
                                        label: __(
                                            "Center",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                        icon: Icons.alignCenter,
                                    },
                                    {
                                        value: "right",
                                        label: __(
                                            "Right",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                        icon: Icons.alignRight,
                                    },
                                ]}
                                onChange={(value) =>
                                    setAttributes({ align: value })
                                }
                                value={align}
                                showIcons={true}
                            />
                            <TextareaControl
                                label={__(
                                    "Success Message",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={successMessage}
                                onChange={(value) =>
                                    setAttributes({ successMessage: value })
                                }
                                help={__(
                                    "This message will be displayed when the form is submitted successfully.",
                                    "premium-blocks-for-gutenberg",
                                )}
                                __nextHasNoMarginBottom={true}
                            />
                            <TextareaControl
                                label={__(
                                    "Error Message",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={errorMessage}
                                onChange={(value) =>
                                    setAttributes({ errorMessage: value })
                                }
                                help={__(
                                    "This message will be displayed when the form is submitted with errors.",
                                    "premium-blocks-for-gutenberg",
                                )}
                                __nextHasNoMarginBottom={true}
                            />
                        </AdvancedPanel>
                        <AdvancedPanel
                            title={__(
                                "Submit Actions",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-form-submit-action"}
                        >
                            <ToggleControl
                                label={__(
                                    "Send Email",
                                    "premium-blocks-for-gutenberg",
                                )}
                                checked={submitActions.sendEmail}
                                onChange={(value) =>
                                    setAttributes({
                                        submitActions: {
                                            ...submitActions,
                                            sendEmail: value,
                                        },
                                    })
                                }
                                __nextHasNoMarginBottom={true}
                            />
                            <ToggleControl
                                label={__(
                                    "MailChimp",
                                    "premium-blocks-for-gutenberg",
                                )}
                                checked={submitActions.mailchimp}
                                onChange={(value) =>
                                    setAttributes({
                                        submitActions: {
                                            ...submitActions,
                                            mailchimp: value,
                                        },
                                    })
                                }
                                __nextHasNoMarginBottom={true}
                            />
                            <ToggleControl
                                label={__(
                                    "MailerLite",
                                    "premium-blocks-for-gutenberg",
                                )}
                                checked={submitActions.mailerlite}
                                onChange={(value) =>
                                    setAttributes({
                                        submitActions: {
                                            ...submitActions,
                                            mailerlite: value,
                                        },
                                    })
                                }
                                __nextHasNoMarginBottom={true}
                            />
                            <ToggleControl
                                label={__(
                                    "FluentCRM",
                                    "premium-blocks-for-gutenberg",
                                )}
                                checked={submitActions.fluentcrm}
                                onChange={(value) =>
                                    setAttributes({
                                        submitActions: {
                                            ...submitActions,
                                            fluentcrm: value,
                                        },
                                    })
                                }
                                __nextHasNoMarginBottom={true}
                            />
                            <ToggleControl
                                label={__(
                                    "Redirect",
                                    "premium-blocks-for-gutenberg",
                                )}
                                checked={submitActions.redirect}
                                onChange={(value) =>
                                    setAttributes({
                                        submitActions: {
                                            ...submitActions,
                                            redirect: value,
                                        },
                                    })
                                }
                                __nextHasNoMarginBottom={true}
                            />
                        </AdvancedPanel>
                        <AdvancedPanel
                            title={__("Button", "premium-blocks-for-gutenberg")}
                            className="premium-panel-body"
                            panelName={"pbg-form-button"}
                        >
                            <PBGPresets
                                setAttributes={setAttributes}
                                presets={buttonsPresets}
                                presetInputType="radioImage"
                            />
                            <ResponsiveRadioControl
                                label={__(
                                    "Alignment",
                                    "premium-blocks-for-gutenberg",
                                )}
                                choices={[
                                    {
                                        value: "flex-start",
                                        label: __(
                                            "Left",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                        icon: Icons.alignLeft,
                                    },
                                    {
                                        value: "center",
                                        label: __(
                                            "Center",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                        icon: Icons.alignCenter,
                                    },
                                    {
                                        value: "flex-end",
                                        label: __(
                                            "Right",
                                            "premium-blocks-for-gutenberg",
                                        ),
                                        icon: Icons.alignRight,
                                    },
                                ]}
                                onChange={(value) =>
                                    setAttributes({ buttonAlign: value })
                                }
                                value={buttonAlign}
                                showIcons={true}
                            />
                            <SelectControl
                                options={BUTTON_SIZE}
                                label={__(
                                    "Button Size",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={buttonSize}
                                onChange={(newSize) =>
                                    setAttributes({ buttonSize: newSize })
                                }
                                __nextHasNoMarginBottom={true}
                            />
                        </AdvancedPanel>
                        {submitActions.sendEmail && (
                            <AdvancedPanel
                                title={__(
                                    "Email Settings",
                                    "premium-blocks-for-gutenberg",
                                )}
                                className="premium-panel-body"
                                panelName={"pbg-form-email-settings"}
                            >
                                <InsideTabs tabs={["from", "to", "cc", "bcc"]}>
                                    <InsideTab
                                        tabTitle={__(
                                            "From",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                    >
                                        <TextControl
                                            label={__(
                                                "Name",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={fromName}
                                            onChange={(value) =>
                                                setAttributes({
                                                    fromName: value,
                                                })
                                            }
                                            __nextHasNoMarginBottom={true}
                                        />
                                    </InsideTab>
                                    <InsideTab
                                        tabTitle={__(
                                            "To",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                    >
                                        <TextControl
                                            label={__(
                                                "Email",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={toEmail}
                                            onChange={(value) =>
                                                setAttributes({
                                                    toEmail: value,
                                                })
                                            }
                                            __nextHasNoMarginBottom={true}
                                        />
                                    </InsideTab>
                                    <InsideTab
                                        tabTitle={__(
                                            "CC",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                    >
                                        <TextControl
                                            label={__(
                                                "Email",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={ccEmail}
                                            onChange={(value) =>
                                                setAttributes({
                                                    ccEmail: value,
                                                })
                                            }
                                            __nextHasNoMarginBottom={true}
                                        />
                                    </InsideTab>
                                    <InsideTab
                                        tabTitle={__(
                                            "BCC",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                    >
                                        <TextControl
                                            label={__(
                                                "Email",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                            value={bccEmail}
                                            onChange={(value) =>
                                                setAttributes({
                                                    bccEmail: value,
                                                })
                                            }
                                            __nextHasNoMarginBottom={true}
                                        />
                                    </InsideTab>
                                </InsideTabs>
                                <TextControl
                                    label={__(
                                        "Subject",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={subject}
                                    onChange={(value) =>
                                        setAttributes({ subject: value })
                                    }
                                    __nextHasNoMarginBottom={true}
                                />
                            </AdvancedPanel>
                        )}
                        {submitActions.mailchimp && (
                            <AdvancedPanel
                                title={__(
                                    "MailChimp Settings",
                                    "premium-blocks-for-gutenberg",
                                )}
                                className="premium-panel-body"
                                panelName={"pbg-form-mailchimp-settings"}
                            >
                                {!mailchimp?.apiKey && (
                                    <p className="form-integrations-note">
                                        {__(
                                            "Please configure the MailChimp API key from",
                                            "premium-blocks-for-gutenberg",
                                        )}{" "}
                                        <a
                                            href={`${admin_url}admin.php?page=pb_panel&path=integrations`}
                                        >
                                            {__(
                                                "here.",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                        </a>
                                    </p>
                                )}
                                <SelectControl
                                    label={__(
                                        "API key",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={mailchimpApiKeyType}
                                    options={[
                                        {
                                            label: __(
                                                "Default",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "default",
                                        },
                                        {
                                            label: __(
                                                "Custom",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "custom",
                                        },
                                    ]}
                                    onChange={(value) => {
                                        setAttributes({
                                            mailchimpApiKeyType: value,
                                            mailchimpListId: "",
                                        });
                                    }}
                                    __nextHasNoMarginBottom={true}
                                />
                                {mailchimpApiKeyType === "custom" && (
                                    <TextControl
                                        label={__(
                                            "API key",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={mailchimpApiKey}
                                        onChange={(value) =>
                                            setAttributes({
                                                mailchimpApiKey: value,
                                            })
                                        }
                                        __nextHasNoMarginBottom={true}
                                    />
                                )}

                                {mailchimpLists?.length > 0 && (
                                    <SelectControl
                                        label={__(
                                            "Select List",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={mailchimpListId}
                                        options={[
                                            {
                                                label: __(
                                                    "Select List",
                                                    "premium-blocks-for-gutenberg",
                                                ),
                                                value: "",
                                            },
                                            ...mailchimpLists.map((list) => ({
                                                label: list.name,
                                                value: list.id,
                                            })),
                                        ]}
                                        onChange={(value) =>
                                            setAttributes({
                                                mailchimpListId: value,
                                            })
                                        }
                                        __nextHasNoMarginBottom={true}
                                    />
                                )}
                                {emailBlocks?.length > 0 && (
                                    <Fragment>
                                        {mailchimpListId && (
                                            <Fragment>
                                                <hr />
                                                <SelectControl
                                                    label={__(
                                                        "Email",
                                                        "premium-blocks-for-gutenberg",
                                                    )}
                                                    value={mailchimpEmailField}
                                                    options={[
                                                        {
                                                            label: __(
                                                                "Select Field",
                                                                "premium-blocks-for-gutenberg",
                                                            ),
                                                            value: "",
                                                        },
                                                        ...emailBlocksOptions,
                                                    ]}
                                                    onChange={(value) =>
                                                        setAttributes({
                                                            mailchimpEmailField:
                                                                value,
                                                        })
                                                    }
                                                    __nextHasNoMarginBottom={
                                                        true
                                                    }
                                                />
                                            </Fragment>
                                        )}

                                        {listMergeFields?.length > 0 &&
                                            listMergeFields.map(
                                                (field, index) => {
                                                    return (
                                                        <SelectControl
                                                            key={`${field.tag}-${field.name}`}
                                                            label={__(
                                                                field.name,
                                                                "premium-blocks-for-gutenberg",
                                                            )}
                                                            value={
                                                                mailchimpMappedFields[
                                                                    index
                                                                ]
                                                                    ? mailchimpMappedFields[
                                                                    index
                                                                    ][
                                                                    "field_name"
                                                                    ]
                                                                    : ""
                                                            }
                                                            options={[
                                                                {
                                                                    label: __(
                                                                        "Select Field",
                                                                        "premium-blocks-for-gutenberg",
                                                                    ),
                                                                    value: "",
                                                                },
                                                                ...innerBlocksOptions,
                                                            ]}
                                                            onChange={(value) =>
                                                                handleMergeFieldChange(
                                                                    index,
                                                                    value,
                                                                )
                                                            }
                                                            __nextHasNoMarginBottom={
                                                                true
                                                            }
                                                        />
                                                    );
                                                },
                                            )}
                                    </Fragment>
                                )}
                            </AdvancedPanel>
                        )}
                        {submitActions.mailerlite && (
                            <AdvancedPanel
                                title={__(
                                    "MailerLite Settings",
                                    "premium-blocks-for-gutenberg",
                                )}
                                className="premium-panel-body"
                                panelName={"pbg-form-mailerlite-settings"}
                            >
                                {!mailerlite?.apiToken && (
                                    <p className="form-integrations-note">
                                        {__(
                                            "Please configure the MailerLite API token from",
                                            "premium-blocks-for-gutenberg",
                                        )}{" "}
                                        <a
                                            href={`${admin_url}admin.php?page=pb_panel&path=integrations`}
                                        >
                                            {__(
                                                "here.",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                        </a>
                                    </p>
                                )}
                                <SelectControl
                                    label={__(
                                        "API token",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={mailerliteApiTokenType}
                                    options={[
                                        {
                                            label: __(
                                                "Default",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "default",
                                        },
                                        {
                                            label: __(
                                                "Custom",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "custom",
                                        },
                                    ]}
                                    onChange={(value) => {
                                        setAttributes({
                                            mailerliteApiTokenType: value,
                                        });
                                        if (value === "default") {
                                            setMailerliteGroups(
                                                mailerlite?.groups || [],
                                            );
                                        }
                                    }}
                                    __nextHasNoMarginBottom={true}
                                />
                                {mailerliteApiTokenType === "custom" && (
                                    <TextControl
                                        label={__(
                                            "API token",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={mailerliteApiToken}
                                        onChange={(value) =>
                                            setAttributes({
                                                mailerliteApiToken: value,
                                            })
                                        }
                                        __nextHasNoMarginBottom={true}
                                    />
                                )}
                                {mailerliteGroups?.length > 0 && (
                                    <SelectControl
                                        label={__(
                                            "Select Group",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        value={mailerliteGroupId}
                                        options={[
                                            {
                                                label: __(
                                                    "Select Group",
                                                    "premium-blocks-for-gutenberg",
                                                ),
                                                value: "",
                                            },
                                            ...mailerliteGroups.map(
                                                (group) => ({
                                                    label: group.name,
                                                    value: group.id,
                                                }),
                                            ),
                                        ]}
                                        onChange={(value) =>
                                            setAttributes({
                                                mailerliteGroupId: value,
                                            })
                                        }
                                        __nextHasNoMarginBottom={true}
                                    />
                                )}
                                {emailBlocks?.length > 0 &&
                                    mailerlite?.apiToken && (
                                        <>
                                            <SelectControl
                                                label={__(
                                                    "Subscriber Email Field",
                                                    "premium-blocks-for-gutenberg",
                                                )}
                                                value={mailerliteEmailField}
                                                options={[
                                                    {
                                                        label: __(
                                                            "Select Email Field",
                                                            "premium-blocks-for-gutenberg",
                                                        ),
                                                        value: "",
                                                    },
                                                    ...emailBlocksOptions,
                                                ]}
                                                onChange={(value) =>
                                                    setAttributes({
                                                        mailerliteEmailField:
                                                            value,
                                                    })
                                                }
                                                __nextHasNoMarginBottom={true}
                                            />
                                            <SelectControl
                                                label={__(
                                                    "Subscriber Name Field",
                                                    "premium-blocks-for-gutenberg",
                                                )}
                                                value={mailerliteNameField}
                                                options={[
                                                    {
                                                        label: __(
                                                            "Select Name Field",
                                                            "premium-blocks-for-gutenberg",
                                                        ),
                                                        value: "",
                                                    },
                                                    ...nameBlocksOptions,
                                                ]}
                                                onChange={(value) =>
                                                    setAttributes({
                                                        mailerliteNameField:
                                                            value,
                                                    })
                                                }
                                                __nextHasNoMarginBottom={true}
                                            />
                                        </>
                                    )}
                            </AdvancedPanel>
                        )}
                        {submitActions.fluentcrm && (
                            <AdvancedPanel
                                title={__(
                                    "FluentCRM Settings",
                                    "premium-blocks-for-gutenberg",
                                )}
                                className="premium-panel-body"
                                panelName={"pbg-form-fluentcrm-settings"}
                            >
                                {!fluentCRM.is_active && (
                                    <p className="form-integrations-note">
                                        {__(
                                            "Please activate the FluentCRM plugin to use this feature.",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                    </p>
                                )}
                                {fluentCRM?.is_active &&
                                    !fluentCRM?.lists?.length && (
                                        <p className="form-integrations-note">
                                            {__(
                                                "Please create a list from FluentCRM to use this feature.",
                                                "premium-blocks-for-gutenberg",
                                            )}
                                        </p>
                                    )}
                                {fluentCRM?.lists?.length > 0 && (
                                    <>
                                        <div className="pbg-fluentcrm-lists">
                                            <p className="pbg-fluentcrm-lists-title">
                                                {__(
                                                    "Select Lists",
                                                    "premium-blocks-for-gutenberg",
                                                )}
                                            </p>
                                            <div>
                                                {fluentCRM.lists.map((list) => {
                                                    return (
                                                        <CheckboxControl
                                                            label={list.title}
                                                            checked={fluentCRMListIds.includes(
                                                                list.id,
                                                            )}
                                                            onChange={(
                                                                isChecked,
                                                            ) => {
                                                                const newLists =
                                                                    [
                                                                        ...fluentCRMListIds,
                                                                    ];
                                                                if (isChecked) {
                                                                    newLists.push(
                                                                        list.id,
                                                                    );
                                                                } else {
                                                                    const index =
                                                                        newLists.indexOf(
                                                                            list.id,
                                                                        );
                                                                    if (
                                                                        index >
                                                                        -1
                                                                    ) {
                                                                        newLists.splice(
                                                                            index,
                                                                            1,
                                                                        );
                                                                    }
                                                                }
                                                                setAttributes({
                                                                    fluentCRMListIds:
                                                                        newLists,
                                                                });
                                                            }}
                                                            __nextHasNoMarginBottom={
                                                                true
                                                            }
                                                        />
                                                    );
                                                })}
                                            </div>
                                        </div>
                                        {emailBlocks?.length > 0 && (
                                            <SelectControl
                                                label={__(
                                                    "Contact Email Field",
                                                    "premium-blocks-for-gutenberg",
                                                )}
                                                value={fluentCRMEmailField}
                                                options={[
                                                    {
                                                        label: __(
                                                            "Select Email Field",
                                                            "premium-blocks-for-gutenberg",
                                                        ),
                                                        value: "",
                                                    },
                                                    ...emailBlocksOptions,
                                                ]}
                                                onChange={(value) =>
                                                    setAttributes({
                                                        fluentCRMEmailField:
                                                            value,
                                                    })
                                                }
                                                __nextHasNoMarginBottom={true}
                                            />
                                        )}
                                        {nameBlocks?.length > 0 && (
                                            <>
                                                <SelectControl
                                                    label={__(
                                                        "Contact First Name Field",
                                                        "premium-blocks-for-gutenberg",
                                                    )}
                                                    value={
                                                        fluentCRMFirstNameField
                                                    }
                                                    options={[
                                                        {
                                                            label: __(
                                                                "Select Name Field",
                                                                "premium-blocks-for-gutenberg",
                                                            ),
                                                            value: "",
                                                        },
                                                        ...nameBlocksOptions,
                                                    ]}
                                                    onChange={(value) =>
                                                        setAttributes({
                                                            fluentCRMFirstNameField:
                                                                value,
                                                        })
                                                    }
                                                    __nextHasNoMarginBottom={
                                                        true
                                                    }
                                                />
                                                <SelectControl
                                                    label={__(
                                                        "Contact Last Name Field",
                                                        "premium-blocks-for-gutenberg",
                                                    )}
                                                    value={
                                                        fluentCRMLastNameField
                                                    }
                                                    options={[
                                                        {
                                                            label: __(
                                                                "Select Name Field",
                                                                "premium-blocks-for-gutenberg",
                                                            ),
                                                            value: "",
                                                        },
                                                        ...nameBlocksOptions,
                                                    ]}
                                                    onChange={(value) =>
                                                        setAttributes({
                                                            fluentCRMLastNameField:
                                                                value,
                                                        })
                                                    }
                                                    __nextHasNoMarginBottom={
                                                        true
                                                    }
                                                />
                                            </>
                                        )}
                                        {fluentCRM?.tags?.length > 0 && (
                                            <div>
                                                <p>
                                                    {__(
                                                        "Select Tags",
                                                        "premium-blocks-for-gutenberg",
                                                    )}
                                                </p>
                                                <div>
                                                    {fluentCRM.tags.map(
                                                        (tag) => {
                                                            return (
                                                                <CheckboxControl
                                                                    label={
                                                                        tag.title
                                                                    }
                                                                    checked={fluentCRMTags.includes(
                                                                        tag.id,
                                                                    )}
                                                                    onChange={(
                                                                        value,
                                                                    ) => {
                                                                        if (
                                                                            value
                                                                        ) {
                                                                            setAttributes(
                                                                                {
                                                                                    fluentCRMTags:
                                                                                        [
                                                                                            ...fluentCRMTags,
                                                                                            tag.id,
                                                                                        ],
                                                                                },
                                                                            );
                                                                        } else {
                                                                            setAttributes(
                                                                                {
                                                                                    fluentCRMTags:
                                                                                        fluentCRMTags.filter(
                                                                                            (
                                                                                                t,
                                                                                            ) =>
                                                                                                t !==
                                                                                                tag.id,
                                                                                        ),
                                                                                },
                                                                            );
                                                                        }
                                                                    }}
                                                                    __nextHasNoMarginBottom={
                                                                        true
                                                                    }
                                                                />
                                                            );
                                                        },
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </>
                                )}
                            </AdvancedPanel>
                        )}
                        {submitActions.redirect && (
                            <AdvancedPanel
                                title={__(
                                    "Redirect Settings",
                                    "premium-blocks-for-gutenberg",
                                )}
                                className="premium-panel-body"
                                panelName={"pbg-form-redirect-settings"}
                            >
                                <TextControl
                                    label={__(
                                        "Redirect To",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={redirectURL}
                                    onChange={(value) =>
                                        setAttributes({ redirectURL: value })
                                    }
                                    __nextHasNoMarginBottom={true}
                                />
                            </AdvancedPanel>
                        )}
                        <AdvancedPanel
                            title={__(
                                "Google reCAPTCHA",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-form-google-settings"}
                        >
                            <ToggleControl
                                label={__(
                                    "Enable",
                                    "premium-blocks-for-gutenberg",
                                )}
                                checked={enableRecaptcha}
                                onChange={(value) =>
                                    setAttributes({ enableRecaptcha: value })
                                }
                                __nextHasNoMarginBottom={true}
                            />
                            {enableRecaptcha && (
                                <RadioComponent
                                    label={__(
                                        "Version",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    choices={[
                                        {
                                            label: __(
                                                "v2",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "v2",
                                        },
                                        {
                                            label: __(
                                                "v3",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                            value: "v3",
                                        },
                                    ]}
                                    onChange={(value) =>
                                        setAttributes({
                                            recaptchaVersion: value,
                                        })
                                    }
                                    value={recaptchaVersion}
                                />
                            )}
                        </AdvancedPanel>
                    </InspectorTab>
                    <InspectorTab key={"style"}>
                        <AdvancedPanel
                            title={__("Labels", "premium-blocks-for-gutenberg")}
                            className="premium-panel-body"
                            panelName={"pbg-form-label-style"}
                        >
                            <PBGTypoControl
                                value={labelsTypography}
                                onChange={(newValue) =>
                                    setAttributes({
                                        labelsTypography: newValue,
                                    })
                                }
                            />
                            <InsideTabs tabs={["normal", "hover"]}>
                                <InsideTab
                                    tabTitle={__(
                                        "Normal",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={labelsColors.text}
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                labelsColors: {
                                                    ...labelsColors,
                                                    text: newValue,
                                                },
                                            })
                                        }
                                    />
                                </InsideTab>
                                <InsideTab
                                    tabTitle={__(
                                        "Hover",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={labelsColors.textHover}
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                labelsColors: {
                                                    ...labelsColors,
                                                    textHover: newValue,
                                                },
                                            })
                                        }
                                    />
                                </InsideTab>
                            </InsideTabs>
                        </AdvancedPanel>
                        <AdvancedPanel
                            title={__("Inputs", "premium-blocks-for-gutenberg")}
                            className="premium-panel-body"
                            panelName={"pbg-form-input-style"}
                        >
                            <PBGTypoControl
                                value={inputsTypography}
                                onChange={(newValue) =>
                                    setAttributes({
                                        inputsTypography: newValue,
                                    })
                                }
                            />
                            <InsideTabs tabs={["normal", "hover", "focus"]}>
                                <InsideTab
                                    tabTitle={__(
                                        "Normal",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={inputsColors.text}
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                inputsColors: {
                                                    ...inputsColors,
                                                    text: newValue,
                                                },
                                            })
                                        }
                                    />
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Background",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={inputsColors.background}
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                inputsColors: {
                                                    ...inputsColors,
                                                    background: newValue,
                                                },
                                            })
                                        }
                                    />
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Placeholder",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={inputsColors.placeholder}
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                inputsColors: {
                                                    ...inputsColors,
                                                    placeholder: newValue,
                                                },
                                            })
                                        }
                                    />
                                </InsideTab>
                                <InsideTab
                                    tabTitle={__(
                                        "Hover",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={inputsColors.textHover}
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                inputsColors: {
                                                    ...inputsColors,
                                                    textHover: newValue,
                                                },
                                            })
                                        }
                                    />
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Background",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={
                                            inputsColors.hoverBackground
                                        }
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                inputsColors: {
                                                    ...inputsColors,
                                                    hoverBackground: newValue,
                                                },
                                            })
                                        }
                                    />
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Border",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={inputsColors.borderHover}
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                inputsColors: {
                                                    ...inputsColors,
                                                    borderHover: newValue,
                                                },
                                            })
                                        }
                                    />
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Placeholder",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={
                                            inputsColors.placeholderHover
                                        }
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                inputsColors: {
                                                    ...inputsColors,
                                                    placeholderHover: newValue,
                                                },
                                            })
                                        }
                                    />
                                </InsideTab>
                                <InsideTab
                                    tabTitle={__(
                                        "Focus",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={inputsColors.textFocus}
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                inputsColors: {
                                                    ...inputsColors,
                                                    textFocus: newValue,
                                                },
                                            })
                                        }
                                    />
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Background",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={
                                            inputsColors.focusBackground
                                        }
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                inputsColors: {
                                                    ...inputsColors,
                                                    focusBackground: newValue,
                                                },
                                            })
                                        }
                                    />
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Border",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={inputsColors.borderFocus}
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                inputsColors: {
                                                    ...inputsColors,
                                                    borderFocus: newValue,
                                                },
                                            })
                                        }
                                    />
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Placeholder",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={
                                            inputsColors.placeholderFocus
                                        }
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                inputsColors: {
                                                    ...inputsColors,
                                                    placeholderFocus: newValue,
                                                },
                                            })
                                        }
                                    />
                                </InsideTab>
                            </InsideTabs>
                            <PremiumBorder
                                label={__(
                                    "Border",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={inputsBorder}
                                onChange={(value) =>
                                    setAttributes({ inputsBorder: value })
                                }
                            />
                            <SpacingControl
                                label={__(
                                    "Margin",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={inputsMargin}
                                onChange={(value) =>
                                    setAttributes({
                                        inputsMargin: value,
                                    })
                                }
                                showUnits={true}
                                responsive={true}
                            />
                            <SpacingControl
                                label={__(
                                    "Padding",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={inputsPadding}
                                onChange={(value) =>
                                    setAttributes({
                                        inputsPadding: value,
                                    })
                                }
                                showUnits={true}
                                responsive={true}
                            />
                        </AdvancedPanel>
                        <AdvancedPanel
                            title={__(
                                "Inputs Icon",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-form-input-icon-style"}
                        >
                            <IconControls
                                iconSize={iconSize}
                                iconPadding={iconPadding}
                                iconMargin={iconMargin}
                                iconBorder={iconBorder}
                                borderHoverColor={borderHoverColor}
                                imgWidth={imgWidth}
                                iconTypeSelect={iconTypeSelect}
                                iconBG={iconBG}
                                iconColor={iconColor}
                                iconHoverBG={iconHoverBG}
                                iconHoverColor={iconHoverColor}
                                setAttributes={setAttributes}
                            />
                        </AdvancedPanel>
                        <AdvancedPanel
                            title={__("Radio", "premium-blocks-for-gutenberg")}
                            className="premium-panel-body"
                            panelName={"pbg-form-radio-style"}
                        >
                            <InsideTabs tabs={["normal", "focus"]}>
                                <InsideTab
                                    tabTitle={__(
                                        "Normal",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Background",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={radioColors.background}
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                radioColors: {
                                                    ...radioColors,
                                                    background: newValue,
                                                },
                                            })
                                        }
                                    />
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Element",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={radioColors.element}
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                radioColors: {
                                                    ...radioColors,
                                                    element: newValue,
                                                },
                                            })
                                        }
                                    />
                                </InsideTab>
                                <InsideTab
                                    tabTitle={__(
                                        "Focus",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Background",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={radioColors.focusBackground}
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                radioColors: {
                                                    ...radioColors,
                                                    focusBackground: newValue,
                                                },
                                            })
                                        }
                                    />
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Element",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={radioColors.elementFocus}
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                radioColors: {
                                                    ...radioColors,
                                                    elementFocus: newValue,
                                                },
                                            })
                                        }
                                    />
                                </InsideTab>
                            </InsideTabs>
                            <PremiumBorder
                                label={__(
                                    "Border",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={radioBorder}
                                onChange={(value) =>
                                    setAttributes({ radioBorder: value })
                                }
                            />
                        </AdvancedPanel>
                        <AdvancedPanel
                            title={__(
                                "Checkbox",
                                "premium-blocks-for-gutenberg",
                            )}
                            className="premium-panel-body"
                            panelName={"pbg-form-checkbox-style"}
                        >
                            <InsideTabs tabs={["normal", "focus"]}>
                                <InsideTab
                                    tabTitle={__(
                                        "Normal",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Background",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={checkboxColors.background}
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                checkboxColors: {
                                                    ...checkboxColors,
                                                    background: newValue,
                                                },
                                            })
                                        }
                                    />
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Element",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={checkboxColors.element}
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                checkboxColors: {
                                                    ...checkboxColors,
                                                    element: newValue,
                                                },
                                            })
                                        }
                                    />
                                </InsideTab>
                                <InsideTab
                                    tabTitle={__(
                                        "Focus",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Background",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={
                                            checkboxColors.focusBackground
                                        }
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                checkboxColors: {
                                                    ...checkboxColors,
                                                    focusBackground: newValue,
                                                },
                                            })
                                        }
                                    />
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Element",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={checkboxColors.elementFocus}
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                checkboxColors: {
                                                    ...checkboxColors,
                                                    elementFocus: newValue,
                                                },
                                            })
                                        }
                                    />
                                </InsideTab>
                            </InsideTabs>
                            <PremiumBorder
                                label={__(
                                    "Border",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={checkboxBorder}
                                onChange={(value) =>
                                    setAttributes({ checkboxBorder: value })
                                }
                            />
                        </AdvancedPanel>
                        <AdvancedPanel
                            title={__("Button", "premium-blocks-for-gutenberg")}
                            className="premium-panel-body"
                            panelName={"pbg-form-button-style"}
                        >
                            <PBGTypoControl
                                value={buttonTypography}
                                onChange={(newValue) =>
                                    setAttributes({
                                        buttonTypography: newValue,
                                    })
                                }
                            />
                            <InsideTabs tabs={["normal", "hover"]}>
                                <InsideTab
                                    tabTitle={__(
                                        "Normal",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={buttonColors.text}
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                buttonColors: {
                                                    ...buttonColors,
                                                    text: newValue,
                                                },
                                            })
                                        }
                                    />
                                    <PremiumBackgroundControl
                                        value={buttonBackgroundOptions}
                                        onChange={(value) =>
                                            setAttributes({
                                                buttonBackgroundOptions: value,
                                            })
                                        }
                                        backgroundVedio={false}
                                        backgroundPresets={
                                            buttonBackgroundPresets
                                        }
                                    />
                                </InsideTab>
                                <InsideTab
                                    tabTitle={__(
                                        "Hover",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                >
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Color",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={buttonColors.textHover}
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                buttonColors: {
                                                    ...buttonColors,
                                                    textHover: newValue,
                                                },
                                            })
                                        }
                                    />
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Background",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={
                                            buttonColors.backgroundHover
                                        }
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                buttonColors: {
                                                    ...buttonColors,
                                                    backgroundHover: newValue,
                                                },
                                            })
                                        }
                                    />
                                    <AdvancedPopColorControl
                                        label={__(
                                            "Border",
                                            "premium-blocks-for-gutenberg",
                                        )}
                                        colorValue={buttonColors.borderHover}
                                        colorDefault={""}
                                        onColorChange={(newValue) =>
                                            setAttributes({
                                                buttonColors: {
                                                    ...buttonColors,
                                                    borderHover: newValue,
                                                },
                                            })
                                        }
                                    />
                                </InsideTab>
                            </InsideTabs>
                            <PremiumBorder
                                label={__(
                                    "Border",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={buttonBorder}
                                onChange={(value) =>
                                    setAttributes({ buttonBorder: value })
                                }
                            />
                            <SpacingControl
                                label={__(
                                    "Margin",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={buttonMargin}
                                onChange={(value) =>
                                    setAttributes({
                                        buttonMargin: value,
                                    })
                                }
                                showUnits={true}
                                responsive={true}
                            />
                            <SpacingControl
                                label={__(
                                    "Padding",
                                    "premium-blocks-for-gutenberg",
                                )}
                                value={buttonPadding}
                                onChange={(value) =>
                                    setAttributes({
                                        buttonPadding: value,
                                    })
                                }
                                showUnits={true}
                                responsive={true}
                            />
                        </AdvancedPanel>
                    </InspectorTab>
                    <InspectorTab key={"advance"} />
                </InspectorTabs>
            </InspectorControls>
            <div
                {...useBlockProps({
                    className: classnames(className, `premium-form ${blockId}`),
                })}
                style={{
                    ...props.style,
                }}
            >
                <style>{loadStyles()}</style>
                <BlockContent blockProps={props}>
                    <form
                        className={`premium-form-container`}
                        style={{
                            textAlign: `${handleResponsiveSingleValue(
                                props.deviceType,
                                align,
                            )}`,
                        }}
                        data-form-id={blockId}
                    >
                        <InnerBlocks
                            template={TEMPLATE}
                            allowedBlocks={[
                                "premium/form-email",
                                "premium/form-name",
                                "premium/form-phone",
                                "premium/form-message",
                                "premium/form-checkbox",
                                "premium/form-radio",
                                "premium/form-toggle",
                                "premium/form-url",
                                "premium/form-date",
                                "premium/form-select",
                                "premium/form-textarea",
                                "premium/container",
                            ]}
                            templateLock={false}
                        />
                        <div
                            className="premium-form-submit-wrap"
                            style={{
                                justifyContent: `${handleResponsiveSingleValue(
                                    props.deviceType,
                                    buttonAlign,
                                )}`,
                            }}
                        >
                            <button
                                className={`premium-button wp-block-button__link premium-button__${buttonSize} premium-form-submit`}
                                style={{
                                    ...paddingCss(
                                        buttonPadding,
                                        props.deviceType,
                                    ),
                                    ...marginCss(
                                        buttonMargin,
                                        props.deviceType,
                                    ),
                                    ...borderCss(
                                        buttonBorder,
                                        props.deviceType,
                                    ),
                                    ...gradientBackground(
                                        buttonBackgroundOptions,
                                        props.deviceType,
                                    ),
                                    color: `${buttonColors.text}`,
                                }}
                                onClick={(e) => {
                                    e.preventDefault();
                                }}
                            >
                                <RichText
                                    tagName="span"
                                    placeholder={__(
                                        "Add Text",
                                        "premium-blocks-for-gutenberg",
                                    )}
                                    value={buttonText}
                                    onChange={(value) =>
                                        setAttributes({ buttonText: value })
                                    }
                                    style={{
                                        ...getTypoCss(
                                            buttonTypography,
                                            props.deviceType,
                                            true,
                                        ),
                                    }}
                                    allowedformats={[]}
                                />
                            </button>
                        </div>
                    </form>
                </BlockContent>
            </div>
        </Fragment>
    );
}

export default compose(addPreviewType)(Edit);
