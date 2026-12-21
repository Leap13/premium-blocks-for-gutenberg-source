const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const path = require('path');
const TerserPlugin = require('terser-webpack-plugin');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');

module.exports = {
    ...defaultConfig,
    plugins: [
        ...defaultConfig.plugins.map(p => {
            if (p.patterns) {
                p.patterns = p.patterns.filter(pattern => pattern.from !== '**/block.json');
            }
            return p;
        }),
        // Add bundle analyzer when ANALYZE env var is set
    ],
    externals: {
        ...defaultConfig.externals,
        '@pbg/components': 'pbg.components',
        '@pbg/helpers': 'pbg.helpers',
        '@pbg/settings': 'pbg.settings'
    },
    module: {
        rules: [
            ...defaultConfig.module.rules,
        ],
    },
    output: {
        ...defaultConfig.output,
        filename: 'index.js',
    },
    optimization: {
        ...defaultConfig.optimization,
        minimizer: [
            new TerserPlugin({
                terserOptions: {
                    format: {
                        comments: false, // Remove all comments
                    },
                    compress: {
                        drop_console: process.env.NODE_ENV === 'production',  // Only remove console in production
                        drop_debugger: process.env.NODE_ENV === 'production', // Only remove debugger in production
                        dead_code: true,         // Remove dead code
                        unused: true,            // Remove unused variables
                    },

                },
                extractComments: false, // Don't extract comments to separate file
            }),
            // Keep other minimizers from defaultConfig if they exist
            ...(defaultConfig.optimization?.minimizer || []).filter(
                minimizer => !(minimizer instanceof TerserPlugin)
            ),
        ],
    },
    performance: {
        // Option 1: Increase the size limits
        maxAssetSize: 512000, // 500kb (default is 250kb)
        maxEntrypointSize: 512000, // 500kb (default is 250kb)

        // Option 2: Disable performance warnings entirely
        // hints: false,

        // Option 3: Only show warnings in production
        // hints: process.env.NODE_ENV === 'production' ? 'warning' : false,
    },
};