/*
 * The markup in this file is built with dom-chef into real DOM nodes, not React elements. Without these
 * pragmas the build compiles it against React's JSX runtime, which the frontend does not load.
 */
/* @jsxRuntime classic */
/* @jsx createElement */
/* @jsxFrag Fragment */

/**
 * WordPress dependencies
 */
import { __, sprintf } from "@wordpress/i18n";

/**
 * External dependencies
 */
import h, { Fragment } from "dom-chef";
import { a } from "react-spring";
const { createElement } = h;
import isEmail from "validator/lib/isEmail";
import isMobilePhone from "validator/lib/isMobilePhone";
import isURL from "validator/lib/isURL";

/**
 * Internal dependencies
 */
import acceptJson from "../form-accept/block.json";
import checkboxJson from "../form-checkbox/block.json";
import dateJson from "../form-date/block.json";
import emailJson from "../form-email/block.json";
import hiddenJson from "../form-hidden/block.json";
import nameJson from "../form-name/block.json";
import phoneJson from "../form-phone/block.json";
import radioJson from "../form-radio/block.json";
import selectJson from "../form-select/block.json";
import textareaJson from "../form-textarea/block.json";
import toggleJson from "../form-toggle/block.json";
import urlJson from "../form-url/block.json";

const blocksAttributes = {
    "premium/form-accept": acceptJson.attributes,
    "premium/form-checkbox": checkboxJson.attributes,
    "premium/form-date": dateJson.attributes,
    "premium/form-email": emailJson.attributes,
    "premium/form-hidden": hiddenJson.attributes,
    "premium/form-name": nameJson.attributes,
    "premium/form-phone": phoneJson.attributes,
    "premium/form-radio": radioJson.attributes,
    "premium/form-select": selectJson.attributes,
    "premium/form-textarea": textareaJson.attributes,
    "premium/form-toggle": toggleJson.attributes,
    "premium/form-url": urlJson.attributes,
};

const getBlockAttributes = (blockName, attributes) => {
    const jsonAttributes = blocksAttributes[blockName];
    const defaults = Object.keys(jsonAttributes).reduce((acc, key) => {
        acc[key] = jsonAttributes[key]?.default || "";
        return acc;
    }, {});

    return {
        ...defaults,
        ...attributes,
    };
};



// Get errors using dom-chef.
const getErrors = (errors) => {
    return (
        <ul className="premium-form-errors">
            {errors.map((error) => {
                return <li className="premium-form-error">{error}</li>;
            })}
        </ul>
    );
};

const addInputError = (element, error) => {
    // Add error after the input.
    element.parentNode.insertBefore(
        <span className="premium-form-input-error-message">{error}</span>,
        element.nextSibling,
    );
};
window.addEventListener("DOMContentLoaded", () => {
    const forms = PBG_Form?.forms;
    const { nonce, ajaxurl, recaptcha } = PBG_Form;
    Object.keys(forms).forEach((formId) => {
        const { innerBlocks, attributes, config } = forms[formId];
        const formElement = document.querySelector(`.${formId}`);
        const recaptchaWrapEl = formElement.querySelector(
            ".premium-form-recaptcha",
        );
        if (recaptchaWrapEl) {
            const recaptchaEl = recaptchaWrapEl.querySelector(".g-recaptcha");
            if (recaptchaEl && recaptcha?.v2SiteKey) {
                // Add site key to recaptcha element.
                recaptchaEl.setAttribute("data-sitekey", recaptcha?.v2SiteKey);
                recaptchaEl.style.display = "block";
            }
            if (
                recaptchaEl &&
                recaptcha?.v3SiteKey &&
                attributes?.recaptchaVersion === "v3"
            ) {
                recaptchaEl.style.display = "none";
            }
        }
        if (formElement) {
            formElement.addEventListener("submit", (e) => {
                e.preventDefault();
                // Add loading class to submit button.
                const submitButton = formElement.querySelector(
                    ".wp-block-button__link.premium-form-submit",
                );
                submitButton.classList.add("loading");
                const allErrors = formElement.querySelectorAll(
                    ".premium-form-input-error-message",
                );
                if (allErrors.length) {
                    allErrors.forEach((error) => {
                        error.remove();
                    });
                }

                const errorMessages = formElement.querySelector(
                    ".premium-form-errors",
                );
                if (errorMessages) {
                    errorMessages.remove();
                }

                // Remove success message.
                const successMessage = formElement.querySelector(
                    ".premium-form-success-message",
                );
                if (successMessage) {
                    successMessage.remove();
                }

                const errors = [];
                if (attributes?.enableRecaptcha) {
                    if (
                        attributes?.recaptchaVersion === "v3" &&
                        recaptcha?.v3SiteKey
                    ) {
                        grecaptcha.ready(function () {
                            grecaptcha
                                .execute(recaptcha.v3SiteKey, {
                                    action: "submit",
                                })
                                .then(function (token) {
                                    if (token) {
                                        submitForm(
                                            formId,
                                            attributes,
                                            innerBlocks,
                                            formElement,
                                            config,
                                            token,
                                        );
                                    } else {
                                        errors.push(
                                            __(
                                                "Please verify that you are not a robot.",
                                                "premium-blocks-for-gutenberg",
                                            ),
                                        );
                                        submitButton.classList.remove(
                                            "loading",
                                        );
                                    }
                                });
                        });
                    } else {
                        if (recaptcha?.v2SiteKey) {
                            const reCaptchaResponse = formElement.querySelector(
                                "#g-recaptcha-response",
                            ).value;
                            if (!reCaptchaResponse) {
                                errors.push(
                                    __(
                                        "Please verify that you are not a robot.",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                );
                                submitButton.classList.remove("loading");
                            } else {
                                submitForm(
                                    formId,
                                    attributes,
                                    innerBlocks,
                                    formElement,
                                    config,
                                    reCaptchaResponse,
                                );
                            }
                        } else {
                            errors.push(
                                __(
                                    "Please verify that you are not a robot.",
                                    "premium-blocks-for-gutenberg",
                                ),
                            );
                            submitButton.classList.remove("loading");
                        }
                    }
                } else {
                    submitForm(formId, attributes, innerBlocks, formElement, config);
                }

                if (errors.length) {
                    const errorsList = getErrors(errors);
                    formElement.appendChild(errorsList);
                    return;
                }
            });
        }
        Object.keys(innerBlocks).forEach((blockId) => {
            const { attrs } = innerBlocks[blockId];

            const innerBlock = document.querySelector(`.${blockId}`);

            if (attrs.iconTypeSelect === "svg") {
                const svg = innerBlock.querySelector(
                    `.premium-form-input-svg-class`,
                );
                // The icon's text is post content: PBG_Svg cleans it right before it is inserted.
                if (svg && window.PBG_Svg) {
                    window.PBG_Svg.render(svg, svg.dataset.src);
                }
            }
        });
    });

    const submitForm = (
        formId,
        attributes,
        innerBlocks,
        formElement,
        config,
        reCaptchaResponse = "",
    ) => {
        const errors = [];
        const body = new FormData();
        const formData = {};
        Object.keys(innerBlocks).forEach((blockId) => {
            const { attrs, blockName } = innerBlocks[blockId];
            const { name, required } = getBlockAttributes(blockName, attrs);
            switch (blockName) {
                case "premium/form-email":
                    const email = formElement.querySelector(
                        `input[name="${name}"]`,
                    );
                    const label = formElement.querySelector(
                        `.premium-form-input-label#${name}`,
                    ).innerHTML;
                    email.classList.remove("premium-form-input-error");
                    if (
                        (email.value && !isEmail(email.value)) ||
                        (required && !email.value)
                    ) {
                        /* translators: %s is the label of the input field (e.g., email) */
                        addInputError(
                            email,
                            sprintf(
                                __(
                                    "Please enter a valid %s.",
                                    "premium-blocks-for-gutenberg",
                                ),
                                label,
                            ),
                        );
                        email.classList.add("premium-form-input-error");
                        errors.push(name);
                        // Skip.
                        break;
                    }

                    formData[label] = email.value;
                    break;
                case "premium/form-checkbox":
                    const checkboxsContainer = formElement.querySelector(
                        `.premium-form-checkbox-items`,
                    );
                    const checkboxs = formElement.querySelectorAll(
                        `input[name="${name}"]`,
                    );
                    const checkboxLabel = formElement.querySelector(
                        `.premium-form-input-label#${name}`,
                    ).innerHTML;
                    const checkboxsArray = Array.from(checkboxs);
                    const checked = checkboxsArray.filter(
                        (checkbox) => checkbox.checked,
                    );
                    if (required && !checked.length) {
                        addInputError(
                            checkboxsContainer,
                            sprintf(
                                /* translators: %s is the label of the checkbox group (e.g., options or items) */
                                __(
                                    "Please select a %s.",
                                    "premium-blocks-for-gutenberg",
                                ),
                                checkboxLabel,
                            ),
                        );
                        errors.push(name);
                        // Skip.
                        break;
                    }
                    if (!checked.length) {
                        formData[checkboxLabel] = "";
                        break;
                    }
                    const checkedValues = checked.map(
                        (checkbox) => checkbox.value,
                    );
                    formData[checkboxLabel] = checkedValues;
                    break;
                case "premium/form-radio":
                    const radiosContainer = formElement.querySelector(
                        `.premium-form-radio-items`,
                    );
                    const radios = formElement.querySelectorAll(
                        `input[name="${name}"]`,
                    );
                    const radioLabel = formElement.querySelector(
                        `.premium-form-input-label#${name}`,
                    ).innerHTML;
                    const radiosArray = Array.from(radios);
                    const checkedRadio = radiosArray.find(
                        (radio) => radio.checked,
                    );
                    if (required && !checkedRadio) {
                        addInputError(
                            radiosContainer,
                            sprintf(
                                __(
                                    "Please select a %s.",
                                    "premium-blocks-for-gutenberg",
                                ),
                                radioLabel,
                            ),
                        );
                        errors.push(name);
                        // Skip.
                        break;
                    }
                    if (!checkedRadio) {
                        formData[radioLabel] = "";
                        break;
                    }
                    formData[radioLabel] = checkedRadio.value;
                    break;
                case "premium/form-textarea":
                    const textarea = formElement.querySelector(
                        `textarea[name="${name}"]`,
                    );
                    const textareaLabel = formElement.querySelector(
                        `.premium-form-input-label#${name}`,
                    ).innerHTML;
                    textarea.classList.remove("premium-form-input-error");
                    if (required && !textarea.value) {
                        /* translators: %s is the label of the input field (e.g., email) */
                        addInputError(
                            textarea,
                            sprintf(
                                __(
                                    "Please enter a valid %s.",
                                    "premium-blocks-for-gutenberg",
                                ),
                                textareaLabel,
                            ),
                        );
                        textarea.classList.add("premium-form-input-error");
                        errors.push(name);
                        // Skip.
                        break;
                    }
                    formData[textareaLabel] = textarea.value;
                    break;
                case "premium/form-select":
                    const select = formElement.querySelector(
                        `select[name="${name}"]`,
                    );
                    const selectLabel = formElement.querySelector(
                        `.premium-form-input-label#${name}`,
                    ).innerHTML;
                    select.classList.remove("premium-form-input-error");
                    if (required && !select.value) {
                        addInputError(
                            select,
                            sprintf(
                                __(
                                    "Please select a %s.",
                                    "premium-blocks-for-gutenberg",
                                ),
                                selectLabel,
                            ),
                        );
                        select.classList.add("premium-form-input-error");
                        errors.push(name);
                        // Skip.
                        break;
                    }
                    formData[selectLabel] = select.value;
                    break;
                case "premium/form-name":
                    const fieldName = formElement.querySelector(
                        `input[name="${name}"]`,
                    );
                    const fieldNameLabel = formElement.querySelector(
                        `.premium-form-input-label#${name}`,
                    ).innerHTML;
                    fieldName.classList.remove("premium-form-input-error");
                    if (required && !fieldName.value) {
                        /* translators: %s is the label of the input field (e.g., email) */
                        addInputError(
                            fieldName,
                            sprintf(
                                __(
                                    "Please enter a valid %s.",
                                    "premium-blocks-for-gutenberg",
                                ),
                                fieldNameLabel,
                            ),
                        );
                        fieldName.classList.add("premium-form-input-error");
                        errors.push(name);
                        // Skip.
                        break;
                    }
                    formData[fieldNameLabel] = fieldName.value;
                    break;
                case "premium/form-phone":
                    const fieldPhone = formElement.querySelector(
                        `input[name="${name}"]`,
                    );
                    const fieldPhoneLabel = formElement.querySelector(
                        `.premium-form-input-label#${name}`,
                    ).innerHTML;
                    fieldPhone.classList.remove("premium-form-input-error");
                    if (
                        (fieldPhone &&
                            fieldPhone?.value &&
                            !isMobilePhone(fieldPhone.value)) ||
                        (required && !fieldPhone.value)
                    ) {
                        /* translators: %s is the label of the input field (e.g., email) */
                        addInputError(
                            fieldPhone,
                            sprintf(
                                __(
                                    "Please enter a valid %s.",
                                    "premium-blocks-for-gutenberg",
                                ),
                                fieldPhoneLabel,
                            ),
                        );
                        fieldPhone.classList.add("premium-form-input-error");
                        errors.push(name);
                        // Skip.
                        break;
                    }
                    formData[fieldPhoneLabel] = fieldPhone.value;
                    break;
                case "premium/form-date":
                    const { validation = {} } = getBlockAttributes(
                        blockName,
                        attrs,
                    );
                    const { from = {}, to = {} } = validation;
                    const {
                        year: fromYear,
                        month: fromMonth,
                        day: fromDay,
                    } = from;
                    const { year: toYear, month: toMonth, day: toDay } = to;
                    const fieldDate = formElement.querySelector(
                        `input[name="${name}"]`,
                    );
                    const fieldDateLabel = formElement.querySelector(
                        `.premium-form-input-label#${name}`,
                    ).innerHTML;
                    fieldDate.classList.remove("premium-form-input-error");
                    if (required && !fieldDate.value) {
                        /* translators: %s is the label of the input field (e.g., email) */
                        addInputError(
                            fieldDate,
                            sprintf(
                                __(
                                    "Please enter a valid %s.",
                                    "premium-blocks-for-gutenberg",
                                ),
                                fieldDateLabel,
                            ),
                        );
                        fieldDate.classList.add("premium-form-input-error");
                        // Skip.
                        break;
                    }
                    if (
                        fromYear &&
                        fromMonth &&
                        fromDay &&
                        toYear &&
                        toMonth &&
                        toDay
                    ) {
                        const fromDate = new Date(fromYear, fromMonth, fromDay);
                        const toDate = new Date(toYear, toMonth, toDay);
                        const selectedDate = new Date(fieldDate.value);
                        if (selectedDate < fromDate || selectedDate > toDate) {
                            /* translators: %s is the label of the input field (e.g., email) */
                            addInputError(
                                fieldDate,
                                sprintf(
                                    __(
                                        "Please enter a valid %s.",
                                        "premium-blocks-for-gutenberg",
                                    ),
                                    fieldDateLabel,
                                ),
                            );
                            fieldDate.classList.add("premium-form-input-error");
                            errors.push(name);
                            // Skip.
                            break;
                        }
                    }
                    formData[fieldDateLabel] = fieldDate.value;
                    break;
                case "premium/form-url":
                    const fieldUrl = formElement.querySelector(
                        `input[name="${name}"]`,
                    );
                    const fieldUrlLabel = formElement.querySelector(
                        `.premium-form-input-label#${name}`,
                    ).innerHTML;
                    fieldUrl.classList.remove("premium-form-input-error");
                    if (required && !fieldUrl.value) {
                        /* translators: %s is the label of the input field (e.g., email) */
                        addInputError(
                            fieldUrl,
                            sprintf(
                                __(
                                    "Please enter a valid %s.",
                                    "premium-blocks-for-gutenberg",
                                ),
                                fieldUrlLabel,
                            ),
                        );
                        fieldUrl.classList.add("premium-form-input-error");
                        errors.push(name);
                        // Skip.
                        break;
                    }
                    if (fieldUrl && fieldUrl?.value && !isURL(fieldUrl.value)) {
                        /* translators: %s is the label of the input field (e.g., email) */
                        addInputError(
                            fieldUrl,
                            sprintf(
                                __(
                                    "Please enter a valid %s.",
                                    "premium-blocks-for-gutenberg",
                                ),
                                fieldUrlLabel,
                            ),
                        );
                        errors.push(name);
                        // Skip.
                        break;
                    }
                    formData[fieldUrlLabel] = fieldUrl.value;
                    break;
                case "premium/form-hidden":
                    const fieldHidden = formElement.querySelector(
                        `input[name="${name}"]`,
                    );
                    formData[name] = fieldHidden.value;
                    break;
                case "premium/form-toggle":
                    const toggleField = formElement.querySelector(
                        `.premium-form-toggle-field`,
                    );
                    const { onState, offState } = getBlockAttributes(
                        blockName,
                        attrs,
                    );
                    const fieldToggle = formElement.querySelector(
                        `input[name="${name}"]`,
                    );
                    const fieldToggleLabel = formElement.querySelector(
                        `.premium-form-input-label#${name}`,
                    ).innerHTML;
                    if (required && !fieldToggle.checked) {
                        addInputError(
                            toggleField,
                            sprintf(
                                /* translators: %s is the name of the field that needs to be checked */
                                __(
                                    "Please check the %s.",
                                    "premium-blocks-for-gutenberg",
                                ),
                                fieldToggleLabel,
                            ),
                        );

                        errors.push(name);
                        // Skip.
                        break;
                    }
                    if (fieldToggle.checked) {
                        formData[fieldToggleLabel] =
                            onState || __("On", "premium-blocks-for-gutenberg");
                    } else {
                        formData[fieldToggleLabel] =
                            offState ||
                            __("Off", "premium-blocks-for-gutenberg");
                    }
                    break;
                case "premium/form-accept":
                    const fieldAccept = formElement.querySelector(
                        `input[name="${name}"]`,
                    );
                    const fieldAcceptLabel = formElement.querySelector(
                        `.premium-form-input-label#${name}`,
                    ).innerHTML;
                    if (required && !fieldAccept.checked) {
                        const acceptParent = fieldAccept.parentNode;
                        addInputError(
                            acceptParent,
                            sprintf(
                                /* translators: %s is the name of the field that needs to be checked */
                                __(
                                    "Please check the %s.",
                                    "premium-blocks-for-gutenberg",
                                ),
                                fieldAcceptLabel,
                            ),
                        );
                        errors.push(name);
                        // Skip.
                        break;
                    }
                    formData[fieldAcceptLabel] = fieldAccept.checked
                        ? __("Yes", "premium-blocks-for-gutenberg")
                        : __("No", "premium-blocks-for-gutenberg");
                    break;
            }
        });

        if (errors.length) {
            // Remove loading class from submit button.
            const submitButton = formElement.querySelector(
                ".wp-block-button__link.premium-form-submit",
            );
            submitButton.classList.remove("loading");
            return;
        }

        // The form's settings (recipient, actions, reCAPTCHA, lists, keys) go back sealed, exactly as the
        // server printed them. Only what the visitor typed is sent in the clear.
        body.append("action", "premium_form_submit");
        body.append("nonce", nonce);
        body.append("form_id", formId);
        body.append("form_config", config || "");
        body.append("form_data", JSON.stringify(formData));
        body.append(
            "recaptcha_settings",
            JSON.stringify({ response: reCaptchaResponse }),
        );

        const { submitActions } = attributes;

        if (submitActions?.mailchimp) {
            let mappedFields = [];
            if (attributes.mailchimpMappedFields.length) {
                mappedFields = attributes.mailchimpMappedFields;
            } else {
                /**
                 * Backward compatibility with old version that use mailchimpFirstNameField and mailchimpLastNameField attributes
                 * manually generating mappedFields corresponding to the old used merge tags.
                 */
                mappedFields = [
                    { field_name: "", field_tag: "FNAME" },
                    { field_name: "", field_tag: "LNAME" },
                ];
            }

            /**
             * Backward compatibility with old version that use mailchimpFirstNameField and mailchimpLastNameField attributes
             * It maps the fields with the corresponding attributes and returns the updated mapped fields.
             */
            const updatedMappedFields = mappedFields.map((field) => {
                if (
                    field.field_tag === "FNAME" &&
                    attributes.mailchimpFirstNameField &&
                    field.field_name === ""
                ) {
                    return {
                        ...field,
                        field_name: attributes.mailchimpFirstNameField,
                    };
                }

                if (
                    field.field_tag === "LNAME" &&
                    attributes.mailchimpLastNameField &&
                    field.field_name === ""
                ) {
                    return {
                        ...field,
                        field_name: attributes.mailchimpLastNameField,
                    };
                }

                return field;
            });

            const mailchimpSettings = {};

            const emailField = formElement.querySelector(
                `input[name="${attributes.mailchimpEmailField}"]`,
            );

            if (emailField) {
                mailchimpSettings.email = emailField.value;
            }

            updatedMappedFields.forEach(({ field_name }) => {
                const fieldElement = formElement.querySelector(
                    `input[name="${field_name}"]`,
                );

                if (field_name.startsWith("phone")) {
                    const countryCodeField = formElement.querySelector(
                        "select.premium-form-phone-code-select",
                    );

                    if (fieldElement && countryCodeField) {
                        mailchimpSettings[
                            field_name
                        ] = `(${countryCodeField.value}) ${fieldElement.value}`;
                    }
                    return;
                }

                if (fieldElement) {
                    mailchimpSettings[field_name] = fieldElement.value;
                }
            });

            body.append(
                "mailchimp_settings",
                JSON.stringify(mailchimpSettings),
            );
        }

        if (submitActions?.mailerlite) {
            const emailField = formElement.querySelector(
                `input[name="${attributes.mailerliteEmailField}"]`,
            );
            const nameField = formElement.querySelector(
                `input[name="${attributes.mailerliteNameField}"]`,
            );
            const mailerliteSettings = {};

            if (emailField) {
                mailerliteSettings.email = emailField.value;
            }
            if (nameField) {
                mailerliteSettings.name = nameField.value;
            }

            body.append(
                "mailerlite_settings",
                JSON.stringify(mailerliteSettings),
            );
        }

        if (submitActions?.fluentcrm) {
            const emailField = formElement.querySelector(
                `input[name="${attributes.fluentCRMEmailField}"]`,
            );
            const firstNameField = formElement.querySelector(
                `input[name="${attributes.fluentCRMFirstNameField}"]`,
            );
            const lastNameField = formElement.querySelector(
                `input[name="${attributes.fluentCRMLastNameField}"]`,
            );
            const fluentcrmSettings = {};
            if (emailField) {
                fluentcrmSettings.email = emailField.value;
            }
            if (firstNameField) {
                fluentcrmSettings.firstName = firstNameField.value;
            }
            if (lastNameField) {
                fluentcrmSettings.lastName = lastNameField.value;
            }
            body.append(
                "fluentcrm_settings",
                JSON.stringify(fluentcrmSettings),
            );
        }

        fetch(ajaxurl, {
            method: "POST",
            body,
        })
            .then(async (response) => {
                const res = await response.json();
                const { successMessage, errorMessage, redirectURL } =
                    attributes;

                if (res.success) {
                    if (!submitActions?.redirect) {
                        const successEl = (
                            <div class="premium-form-success-message">
                                {successMessage}
                            </div>
                        );
                        formElement.appendChild(successEl);
                        // Remove loading class from submit button.
                        const submitButton = formElement.querySelector(
                            ".wp-block-button__link.premium-form-submit",
                        );
                        submitButton.classList.remove("loading");
                        // Clear form.
                        formElement.querySelector("form").reset();
                        return;
                    }
                    if (!redirectURL) {
                        return;
                    }
                    // Redirect.
                    window.location.replace(redirectURL);
                } else {
                    const errorEl = (
                        <div class="premium-form-error-message">
                            {errorMessage}
                        </div>
                    );
                    formElement.appendChild(errorEl);
                    // Remove loading class from submit button.
                    const submitButton = formElement.querySelector(
                        ".wp-block-button__link.premium-form-submit",
                    );
                    submitButton.classList.remove("loading");
                }
            })
            .catch((error) => {
                const errorsList = getErrors([error]);
                formElement.appendChild(errorsList);
                // Remove loading class from submit button.
                const submitButton = formElement.querySelector(
                    ".wp-block-button__link.premium-form-submit",
                );
                submitButton.classList.remove("loading");
            });
    };
})
