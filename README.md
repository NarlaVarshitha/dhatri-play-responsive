# Dhatri Play website

Static site: one responsive page per topic. No server code and no build step needed to deploy.

## Structure
    index.html            Home
    about.html  certificates.html  create-space.html  products.html  projects.html  trusted-by.html
    spaces/               Spaces overview (index.html) and the 8 sector pages
    assets/css/           Stylesheets
    assets/js/            Scripts (header and footer: site-chrome.js)
    assets/img/           Images, grouped by use
    assets/fonts/         Embedded fonts
    assets/intro/         Homepage 3D intro (loaded in a frame)
    assets/vendor/        three.js r128 for the 3D planner
    docs/                 Design notes and Tailwind settings (do not need uploading)

## Deploy
Upload everything except `docs/` and this file to the web root.

## Editing
- Header and footer: `assets/js/site-chrome.js` (one copy for all pages).
- `theme-*.css` hold only the Tailwind classes in use. After adding new classes, rebuild from `docs/tailwind/`
  (needs Node, `tailwindcss@3`, `@tailwindcss/forms`, `@tailwindcss/container-queries`):

      npx tailwindcss -c spaces.config.js -i input.css -o ../../assets/css/theme-spaces.css --minify

  Same for `catalogue` and `planner`.
- `home.css` was also trimmed to the rules the homepage uses.

## Old addresses
Pages moved from `<name>_desktop/code.html` and `<name>_mobile/code.html` to the files above.
If the old addresses are already public, add redirects on the host.
