/**
 * WordPress dependencies
 */
import apiFetch from "@wordpress/api-fetch";
import { addQueryArgs } from "@wordpress/url";
import { __ } from "@wordpress/i18n";

export function getAsyncData() {
    /**
     * Get library data.
     *
     * @param {(object)} userData
     *
     * @return {Promise<object>} Promise returns object
     */
    async function processPattern(content, imageCollection = "", forms = "") {
        try {
            const response = await apiFetch({
                path: "/pbg-templates/v2/process_pattern",
                method: "POST",
                data: {
                    content,
                    image_library: imageCollection,
                    forms,
                },
            });
            return response;
        } catch (error) {
            const message = error?.message ? error.message : error;
            console.log(`ERROR: ${message}`);
            return "failed";
        }
    }

    /**
     * Favorite data.
     *
     * @param {(object)} userData
     *
     * @return {Promise<object>} Promise returns object
     */
    async function getFavorites(block_id, status, type) {
        try {
            const response = await apiFetch({
                path: "/pbg-templates/v2/favorite",
                method: "POST",
                data: {
                    block_id,
                    status,
                    type,
                },
            });
            return response;
        } catch (error) {
            const message = error?.message ? error.message : error;
            console.log(`ERROR: ${message}`);
            return "failed";
        }
    }

    async function getSavedFavorites() {
        try {
            const response = await apiFetch({
                path: "/pbg-templates/v2/get_save_favorite",
            });
            return response;
        } catch (error) {
            const message = error?.message ? error.message : error;
            console.log(`ERROR: ${message}`);
            return "failed";
        }
    }

    /**
     * Get pattern data.
     *
     * @param {(object)} userData
     *
     * @return {Promise<object>} Promise returns object
     */
    async function getPatterns(
        library,
        reload,
        library_url = null,
        key = null,
    ) {
        try {
            const response = await apiFetch({
                path: addQueryArgs("/pbg-templates/v2/get_pattern", {
                    library_url: library_url ? library_url : "",
                    key: key ? key : library,
                }),
            });
            return response;
        } catch (error) {
            const message = error?.message ? error.message : error;
            console.log(`ERROR: ${message}`);
            return "failed";
        }
    }

    async function getPatternContent(templateId) {
        try {
            const response = await apiFetch({
                path: addQueryArgs(
                    `/pbg-templates/v2/get_pattern_content/${templateId}`,
                ),
            });
            return response;
        } catch (error) {
            const message = error?.message ? error.message : error;
            console.log(`ERROR: ${message}`);
            return "failed";
        }
    }

    return {
        processPattern,
        getPatterns,
        getFavorites,
        getPatternContent,
        getSavedFavorites,
    };
}
