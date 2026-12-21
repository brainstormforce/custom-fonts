# Custom Fonts

## Project Overview

Custom Fonts is a WordPress plugin by Brainstorm Force. Upload custom fonts or host Google fonts locally for performance, privacy, and full site editing support.

- **Version:** 2.1.19
- **Text Domain:** custom-fonts
- **Main File:** custom-fonts.php
- **Requires:** WordPress, PHP 5.6+

## Tech Stack

- **Language:** PHP
- **Platform:** WordPress
- **Build:** Grunt (i18n, readme conversion)
- **Coding Standards:** PHPCS with WordPress standards

## Commands

```bash
# Install dependencies
npm install
composer install

# Build (i18n + readme)
npx grunt

# Generate translations
npx grunt i18n

# Convert readme.txt to README.md
npx grunt readme

# Run PHPCS
./vendor/bin/phpcs .
```

## Architecture

This is a WordPress plugin following standard WordPress patterns:
- Entry point: `custom-fonts.php`
- Constants defined for version, file path, base, dir, and URI
- Classes loaded via `after_setup_theme` or `plugins_loaded` hook
- Follows WordPress Coding Standards (WPCS)

## Conventions

- Use WordPress hooks (`add_action`, `add_filter`) for extensibility
- Prefix all functions and classes to avoid conflicts
- Use `custom-fonts` text domain for all translatable strings
- Escape all output (`esc_html`, `esc_attr`, `esc_url`, `wp_kses`)
- Sanitize all input (`sanitize_text_field`, `absint`, etc.)
- Use nonces for form submissions and AJAX requests
- Follow WordPress PHP coding standards

## Security gotchas

- The `bsf_custom_fonts` post type maps every capability to `edit_theme_options` — the same cap the Custom Fonts screen, REST feed, and every admin AJAX handler already require. Do not switch it back to `capability_type => 'post'`: that let any Author publish fonts and store the (unprotected) `font-type` / `fonts-data` meta via the core add-meta endpoint, feeding an admin-side stored XSS. The two meta keys are also registered with an `edit_theme_options` `auth_callback`.
- The font data the REST feed returns is attacker-influenced. In the dashboard app, write it with `textContent`, never `innerHTML` — `JSON.stringify` keeps `<`/`>`, so `innerHTML` would execute a crafted `font_name`.
- `sanitize_svg()` normalizes whitespace/control characters before its scheme/keyword check (so `javascr&#9;ipt:` can't bypass it) and allows `href` only when it points to a local `#fragment`. SVG uploads are limited to `edit_theme_options` users. Keep all three when touching SVG handling.
