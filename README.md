# Premium Blocks for Gutenberg: source code

This repository holds the complete, human-readable source code of the WordPress plugin
[Premium Blocks for Gutenberg](https://wordpress.org/plugins/premium-blocks-for-gutenberg/), with
everything needed to build it: the PHP, the JavaScript and Sass sources, the build configuration
and the lockfiles.

It mirrors the versions released on WordPress.org. Each release has a tag with its version number
(this snapshot is version 2.3.23). Versions before 2.3.23 are not in this repository; they are
available from the plugin's [Advanced View on WordPress.org](https://wordpress.org/plugins/premium-blocks-for-gutenberg/advanced/).

To use the plugin on a website, install it from WordPress.org. This repository has no built files:
a fresh copy must be built, as described below, before WordPress can run it.

## Build

You need [Node.js](https://nodejs.org/) 20 with npm 10 (the versions the release is built and
tested with) and an internet connection to download the npm packages.
Run every command from the repository root, in this order:

```sh
# 1. Build tools and editor dependencies
npm ci --legacy-peer-deps

# 2. Styles and front-end scripts (Sass, CSS minification, JavaScript minification)
npx grunt sass cssmin:css uglify

# 3. Block editor and front-end bundles (needs assets/js/minified/settings.min.js from step 2)
npm run build

# 4. Admin settings page
(cd admin/includes/pb-panel/assets/js && npm ci --legacy-peer-deps && npm run build)

# 5. Global settings sidebars (uses the packages installed in step 1)
(cd src/global-settings && npm ci --legacy-peer-deps && npm run build)

# 6. Templates library
(cd src/templates && npm ci --legacy-peer-deps && npm run build)
```

Step 4 must come after step 2: both write `admin/includes/pb-panel/assets/js/build/index.css`,
and the release uses the file from step 4.

The folder is then a complete plugin. Copy it to `wp-content/plugins/premium-blocks-for-gutenberg/`
to run it. `npm start` (and `npm start` in the folders of steps 4 to 6) rebuilds on every change
during development.

## Where each built file comes from

| Built file (in the plugin package) | Source | Built by |
|---|---|---|
| `assets/js/build/blocks/` | `src/index.js`, `src/blocks/`, `src/components/` | step 3 |
| `assets/js/build/pbg/` | `src/pbg.js`, `src/components/`, `assets/js/settings.js`, `assets/icons/` | step 3 |
| `assets/js/build/gallery/` | `src/blocks/gallery/view.js` | step 3 |
| `assets/js/build/equal-height/` | `src/blocks/container/view.js` | step 3 |
| `assets/js/build/svg-draw/` | `src/blocks/svg-draw/view.js`, `src/components/svg-draw/` | step 3 |
| `assets/js/build/form/` | `src/blocks/form/view.js` | step 3 |
| `assets/js/build/entrance-animation/editor/` and `frontend/` | `src/global-features/entrance-animation/` | step 3 |
| `assets/js/build/copy-paste-style/` | `src/global-features/copy-paste-style/` | step 3 |
| `assets/js/build/display-conditions/` | `src/global-features/display-conditions/` | step 3 |
| `assets/js/minified/<name>.min.js` | `assets/js/<name>.js` | step 2 (`uglify`) |
| `assets/css/<block>.css` | `src/blocks/<block>/style.scss` | step 2 (`sass`) |
| `assets/css/editorpanel.css` | `assets/sass/editorpanel.scss` | step 2 (`sass`) |
| `admin/assets/dashboard.css` | `admin/includes/dashboard.scss` | step 2 (`sass`) |
| `assets/css/minified/<name>.min.css` | `assets/css/<name>.css` | step 2 (`cssmin`) |
| `admin/includes/pb-panel/assets/js/build/` | `admin/includes/pb-panel/assets/js/src/` | step 4 |
| `global-settings/build/post-editor-sidebar/` and `site-editor-sidebar/` | `src/global-settings/src/` | step 5 |
| `templates/build/templates/` | `src/templates/` | step 6 |

`Gruntfile.js` lists exactly which files step 2 writes. The other CSS files in `assets/css/` are
written by hand and used as they are; `assets/css/minified/button-group.min.css` and
`template.min.css` are minified copies of `assets/css/button-group.css` and `assets/css/template.css`.

Third-party libraries are included as their upstream release files, mostly in `assets/js/lib/`.
`third-party-licenses.txt` lists each one with its version, licence and copyright; their readable
source is published by their authors.

## Reporting security issues

Please do not report security problems in public issues. [SECURITY.md](SECURITY.md) explains how to
report them privately.

## Licence

Premium Blocks for Gutenberg is free software, released under the GNU General Public License,
version 3 ([license.txt](license.txt)). The bundled third-party components keep their own licences,
listed in [third-party-licenses.txt](third-party-licenses.txt).
