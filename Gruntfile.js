module.exports = function (grunt) {
    "use strict";

    const pkgInfo = grunt.file.readJSON("package.json");
    const sass = require("sass");

    const blocks = [
        "accordion",
        "banner",
        "bullet-list",
        "button",
        "content-switcher",
        "count-up",
        "dual-heading",
        "fancy-text",
        "heading",
        "icon",
        "icon-box",
        "image-separator",
        "lottie",
        "maps",
        "Modal",
        "person",
        "pricing-table",
        "container",
        "section",
        "testimonials",
        "video-box",
        "price",
        "text",
        "badge",
        "image",
        "icon-group",
        "switcher-child",
        "counter",
        "buttons",
        "instagram-feed",
        "instagram-feed-header",
        "instagram-feed-posts",
        "post",
        "svg-draw",
        "form",
        "form-toggle",
        "form-checkbox",
        "form-radio",
        "form-accept",
        "form-phone",
        "form-select",
        "gallery",
        "tabs",
        "off-canvas",
        "one-page-scroll",
        "star-ratings",
    ];
    const sassFiles = {};
    const minifyFiles = {};

    blocks.map(
        (block) =>
        (sassFiles[
            `./assets/css/${block}.css`
        ] = `./src/blocks/${block}/style.scss`)
    );
    blocks.map(
        (block) =>
        (minifyFiles[
            `./assets/css/minified/${block}.min.css`
        ] = `./assets/css/${block}.css`)
    );

    // Test files never ship, wherever they are inside the packaged folders (same rules as .distignore).
    // Scoped to those folders: grunt globs every "!" pattern against the disk, a "**/" pattern walks node_modules.
    const packagedDirs =
        "{classes,blocks-config,includes,languages,admin,assets,global-settings,templates}";
    const testFileExclusions = [
        `!${packagedDirs}/**/{node_modules,tests,__tests__,specs,artifacts,playwright-report,test-results}/**`,
        `!${packagedDirs}/**/{playwright,jest}.config.*`,
        `!${packagedDirs}/**/*.{spec,test}.{js,jsx,ts,tsx}`,
    ];

    //Grunt Configuration
    grunt.initConfig({
        pkg: pkgInfo,

        bumpup: {
            options: {
                updateProps: {
                    pkg: "package.json",
                },
            },
            file: "package.json",
        },
        sass: {
            options: {
                sourcemap: "false",
                implementation: sass,
            },
            dist: {
                files: [
                    {
                        "./assets/css/editorpanel.css":
                            "./assets/sass/editorpanel.scss",
                    },
                    {
                        "./admin/includes/pb-panel/assets/js/build/index.css":
                            "./admin/includes/pb-panel/assets/js/src/scss/pb-panel.scss",
                    },
                    {
                        "./admin/assets/dashboard.css":
                            "./admin/includes/dashboard.scss",
                    },

                    sassFiles,
                ],
            },
        },
        cssmin: {
            css: {
                files: [
                    {
                        "./assets/css/minified/editorpanel.min.css":
                            "./assets/css/editorpanel.css",
                    },
                    {
                        "./assets/css/minified/blockseditor.min.css":
                            "./assets/css/blockseditor.css",
                    },
                    {
                        "./assets/css/minified/style-blocks-rtl.min.css":
                            "./assets/css/style-blocks-rtl.css",
                    },
                    minifyFiles,
                ],
            },
        },
        copy: {
            main: {
                options: {
                    mode: true,
                },
                src: [
                    // Root plugin entry point
                    "premium-blocks-for-gutenberg.php",
                    "readme.txt",
                    // The plugin's licence and the notices of the bundled third-party code
                    "license.txt",
                    "third-party-licenses.txt",
                    // WPML reads this at run time
                    "wpml-config.xml",
                    // PHP classes
                    "classes/**",
                    // Block render callbacks and block.json files
                    "blocks-config/**",
                    // PHP includes
                    "includes/**",
                    // Translations
                    "languages/**",
                    // Admin panel — built assets only, exclude source files
                    "admin/**",
                    "!admin/includes/pb-panel/assets/js/node_modules/**",
                    "!admin/includes/pb-panel/assets/js/package.json",
                    "!admin/includes/pb-panel/assets/js/package-lock.json",
                    "!admin/includes/pb-panel/assets/js/src/**",
                    "!admin/includes/dashboard.scss",
                    "!admin/includes/pb-panel/assets/js/node_modules/**",
                    "!admin/includes/pb-panel/assets/js/package-lock.json",
                    "!admin/includes/pb-panel/assets/js/package.json",
                    "!admin/includes/pb-panel/assets/js/src/**",
                    "!admin/includes/dashboard.scss",
                    // Minified CSS only (skip unminified source CSS)
                    "assets/css/minified/**",
                    // Built JS bundles (no source maps)
                    "assets/js/build/**",
                    "!**/*.map",
                    // Vendor JS libraries
                    "assets/js/lib/**",
                    // Minified standalone JS files
                    "assets/js/minified/**",
                    // Their readable sources (WordPress.org asks for human-readable code)
                    "assets/js/*.js",
                    // Static assets
                    "assets/icons/**",
                    "assets/img/**",
                    // Global settings — PHP class + built JS/CSS only
                    "global-settings/class-pbg-global-settings.php",
                    "global-settings/build/**",
                    // Templates — built JS/CSS only
                    "templates/build/**",
                    // Kept last: a "!" pattern only filters the patterns listed before it.
                    ...testFileExclusions,
                ],
                dest: "premium-blocks-for-gutenberg/",
            },
        },
        compress: {
            main: {
                options: {
                    archive: "premium-blocks-for-gutenberg.zip",
                    mode: "zip",
                },
                files: [
                    {
                        src: [
                            "./premium-blocks-for-gutenberg/**",
                            "!**/.DS_Store",
                        ],
                    },
                ],
            },
        },
        uglify: {
            js: {
                options: {
                    compress: {
                        drop_console: true, // <-
                    },
                },
                files: [
                    {
                        expand: true,
                        cwd: "assets/js",
                        src: ["*.js", "!*.min.js"],
                        dest: "assets/js/minified",
                        ext: ".min.js",
                    },
                ],
            },
        },

        clean: {
            main: ["premium-blocks-for-gutenberg"],
            zip: ["*.zip"],
        },
        wp_readme_to_markdown: {
            your_target: {
                files: {
                    "README.md": "readme.txt",
                },
            },
        },
        makepot: {
            target: {
                options: {
                    domainPath: "/",
                    mainFile: "premium-blocks-for-gutenberg.php",
                    potFilename: "languages/premium-blocks-for-gutenberg.pot",
                    include: [
                        "assets/js/*.js",
                        "assets/js/build/*/*.js",
                        "assets/index.js",
                        "premium-blocks-for-gutenberg.php",
                    ],
                    exclude: ["admin/includes"],
                    potHeaders: {
                        poedit: true,
                        "x-poedit-keywordslist": true,
                    },
                    type: "wp-plugin",
                    updateTimestamp: true,
                    potHeaders: {
                        "Project-Id-Version":
                            "Premium Blocks for Gutenberg 2.1.33",
                        "Report-Msgid-Bugs-To":
                            "https://wordpress.org/support/plugin/premium-blocks-for-gutenberg",
                        Language: "en",
                        "X-Generator": "grunt-wp-i18n 1.0.3",
                    },
                    keywords: [
                        "__:1,2",
                        "_e:1,2",
                        "_x:1,2,3",
                        "_ex:1,2,3",
                        "_n:1,2",
                        "_nx:1,2,3",
                    ],
                },
            },
        },
        addtextdomain: {
            options: {
                textdomain: "premium-blocks-for-gutenberg",
                updateDomains: true,
            },
            target: {
                files: {
                    src: [
                        "*.php",
                        "**/*.php",
                        "!node_modules/**",
                        "!php-tests/**",
                        "!bin/**",
                        "!admin/includes/**",
                    ],
                },
            },
        },
        shell: {
            buildBlocks: {
                command: "npm run build",
            },
            buildAdmin: {
                command: "npm run build",
                options: {
                    execOptions: {
                        cwd: "admin/includes/pb-panel/assets/js",
                    },
                },
            },
            buildGlobalSettings: {
                command: "npm run build",
                options: {
                    execOptions: {
                        cwd: "src/global-settings",
                    },
                },
            },
            buildTemplates: {
                command: "npm run build",
                options: {
                    execOptions: {
                        cwd: "src/templates",
                    },
                },
            },
        },
    });

    // Needs a Google Fonts Developer API key in the GOOGLE_FONTS_API_KEY environment variable.
    grunt.registerTask("update-gfonts", function () {
        const apiKey = process.env.GOOGLE_FONTS_API_KEY;
        if (!apiKey) {
            grunt.fail.fatal("update-gfonts: set GOOGLE_FONTS_API_KEY to a Google Fonts API key.");
        }
        this.async();
        const request = require("request");
        const fs = require("fs");
        request(
            "https://www.googleapis.com/webfonts/v1/webfonts?key=" + encodeURIComponent(apiKey),
            function (error, response, body) {
                const data = JSON.parse(body);
                let fonts = {};

                data.items.forEach((font) => {
                    const fontName = font.family;

                    const fontData = {
                        name: fontName,
                    };

                    fonts[fontName] = fontData;
                });

                fonts = JSON.stringify(fonts);
                const keepFont = `const fonts = ${fonts}; export default fonts;`;
                fs.writeFile(
                    "src/components/premium-fonts.js",
                    keepFont,
                    function (err) {
                        if (!err) {
                            console.log("Fonts updated successfully");
                        }
                    }
                );
            }
        );
    });

    grunt.registerTask("syncBranches", function () {
        const done = this.async();
        const { exec } = require("child_process");
        const sourceBranch = "master-2.2.2";
        const branches = [
            "master-2.2.2-templates",
            "master-2.2.1-all-blocks-features",
        ];

        function runCommand(command, callback) {
            exec(command, (error, stdout, stderr) => {
                if (error) {
                    console.error(`Error: ${stderr}`);
                    return callback(error);
                }
                console.log(stdout);
                callback(null);
            });
        }

        function processBranches(index) {
            if (index >= branches.length) {
                console.log("✅ All branches have been updated.");
                return done();
            }

            const branch = branches[index];
            console.log(`🔄 Merging ${sourceBranch} into ${branch}...`);

            // No `--exclude`! Just a normal merge
            const mergeCommand = `git checkout ${branch} && git merge ${sourceBranch} --no-edit && git push origin ${branch}`;

            runCommand(mergeCommand, (err) => {
                if (err) {
                    console.error(`❌ Failed to merge into ${branch}`);
                    return done(false);
                }
                processBranches(index + 1);
            });
        }

        console.log("🔄 Syncing branches...");

        runCommand(
            `git checkout ${sourceBranch} && git pull origin ${sourceBranch}`,
            (err) => {
                if (err) {
                    console.error(`❌ Failed to update ${sourceBranch}.`);
                    return done(false);
                }
                processBranches(0);
            }
        );
    });

    /* Read File Generation task */
    grunt.loadNpmTasks("grunt-wp-readme-to-markdown");
    grunt.loadNpmTasks("grunt-bumpup");
    grunt.loadNpmTasks("grunt-sass");
    grunt.loadNpmTasks("grunt-contrib-cssmin");
    grunt.loadNpmTasks("grunt-contrib-copy");
    grunt.loadNpmTasks("grunt-contrib-compress");
    grunt.loadNpmTasks("grunt-contrib-clean");
    grunt.loadNpmTasks("grunt-wp-i18n");
    grunt.loadNpmTasks("grunt-shell");
    grunt.loadNpmTasks("grunt-contrib-uglify");

    // Run readme task
    grunt.registerTask("readme", ["wp_readme_to_markdown"]);
    // SASS compile
    grunt.registerTask("default", ["sass", "cssmin:css", "uglify", "makepot"]);
    // min all
    grunt.registerTask("minify", ["cssmin:css", "uglify"]);

    grunt.registerTask("i18n", ["makepot"]);

    grunt.registerTask("domain", ["addtextdomain"]);

    grunt.registerTask("build:scripts", [
        "shell:buildBlocks",
        "shell:buildAdmin",
        "shell:buildGlobalSettings",
        "shell:buildTemplates",
    ]);

    //Run bumpup, readme tasks
    grunt.registerTask("build", (releaseType) => {
        releaseType = releaseType ? releaseType : "patch";

        var prevStableVersion =
            "patch" === releaseType
                ? pkgInfo.prev_stable_version
                : pkgInfo.version;

        grunt.config.set("prev_stable_version", prevStableVersion);

        grunt.task.run("bumpup:" + releaseType);

        grunt.task.run("readme");
    });

    // Checks the zip that was just written. On any internal or development file, or a missing
    // runtime file, the zip is deleted and the release fails. Never downgrade this to a warning.
    grunt.registerTask("verify-package", function () {
        const zip = "premium-blocks-for-gutenberg.zip";
        if (!grunt.file.exists(zip)) {
            grunt.fail.fatal("verify-package: " + zip + " was not created.");
        }
        const result = require("child_process").spawnSync(
            process.execPath,
            [".github/scripts/check-release-package.js", zip],
            { stdio: "inherit" }
        );
        if (result.status !== 0) {
            grunt.file.delete(zip);
            grunt.fail.fatal(
                "The release package failed its check and " + zip + " was deleted. See the list above."
            );
        }
    });

    /* Run release tasks */
    grunt.registerTask("release", [
        "clean:zip",
        "clean:main",
        "copy",
        "compress",
        "clean:main",
        "verify-package",
    ]);
};
