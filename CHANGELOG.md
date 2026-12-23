# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project adheres to [Semantic Versioning](https://semver.org/).

## [2.1.0] - 2026-12-23

### Added

- **`accept` for file fields.** The file types the input takes, as in the HTML attribute (`'.csv,.json'`, `'image/*'`). It is passed to the input and checked before submit.
- **`preview` for file fields that take images:** `'avatar'` (default) or `'thumbnail'`, the whole image uncropped and nothing while there is none.
- **`fileType` string** for that error (breaking only for a custom `ViracochaStrings` object written out in full).

### Changed

- **A file field shows an image preview only if its `accept` includes images.** It used to show it always. Add `accept: 'image/*'` to the fields that hold a picture.

## [2.0.0] - 2026-12-21

### Added

- **Languages by name.** `setLocale('en')` (or `setLocale(() => data.locale)`, to follow a language that changes) sets the language of a component tree; `getLocale()` reads it back; `registerLocale('pt', { … })` adds a language, falling back to its base language and then to Spanish for what it leaves out; `availableLocales()` lists them. `es` and `en` still come bundled. `setLocale` takes the words to change as a second argument: `setLocale('en', { save: 'Confirm' })`.

### Changed

- **The README shows status badges** for npm, the latest release, the license, CI and CodeQL.

### Removed

- **`setStrings` is gone (breaking).** `setLocale` does what it did: `setStrings(en)` becomes `setLocale('en')`, and `setStrings({ save: 'Confirm' })` becomes `setLocale('es', { save: 'Confirm' })`.

## [1.0.3] - 2026-12-11

### Fixed

- **The read and edit views could show the wrong record.** `GenericCRUD` took the first object in the page data that has the `idKey`, and SvelteKit puts what the layouts return ahead of what the page returns, so an app whose layout returns the signed-in `user` got the user's data (an empty edit form, or the user's `id` sent to the `read` endpoint) instead of the record. It now looks first under the `dataKey`: have `load` return the single record under that same key when the URL has `?id=` (`{ articles: article }`), as it returns the list otherwise. A record under any other key is still found the old way, so existing pages keep working; moving it under the `dataKey` is what makes the choice certain.

### Changed

- **The README's example `load` returns the record under the `dataKey`** (`{ articles: article }`), and the paragraphs on `load` and `dataKey` explain it.

## [1.0.2] - 2026-12-05

### Fixed

- **The README documents `truncateUpTo` instead of `formatTruncateTextUpTo`.** That formatter was removed long before `1.0.0`, in favour of the `truncateUpTo` option on an attribute, which truncates a list column's text and combines with any `formatter`. The README still described the old one, so following it failed with `Module 'viracocha' has no exported member 'formatTruncateTextUpTo'`. If you still import it, replace `formatter: formatTruncateTextUpTo(80)` with `truncateUpTo: 80`.

## [1.0.1] - 2026-12-05

The first release made by the GitHub workflow: from here on, creating a release publishes to npm.

### Added

- **Automatic checks.** Every pull request and every push to `main` runs ESLint, `svelte-check`, the unit tests, the Playwright end-to-end tests, and the package build with `publint`.
- **Publishing from GitHub.** Creating a GitHub release tagged `vX.Y.Z` publishes that version to npm with Trusted Publishing, after re-running the checks and confirming the tag matches the `version` in `package.json`.
- **`lint:eslint` script.** ESLint on its own, which is what the checks run: `lint` also runs `prettier --check`, which still reports style differences in files that predate this project.
- **This changelog**, shipped in the package.

### Fixed

- **ESLint errors in `Select` and `MultiSelect`.** A leftover `svelte-ignore a11y_no_noninteractive_element_interactions` comment on each one suppressed a warning that never fires. Behaviour is unchanged.

### Changed

- **`packageManager`** is pinned to `pnpm@11.25.0`, so CI and local installs use the same pnpm.

## [1.0.0] - 2026-12-05

Viracocha is the former `runeforge` (last version `0.0.66`) under a new name, with the same components and behaviour: a SvelteKit toolkit for metadata-driven CRUD interfaces with tables, forms and actions. This release changes names only, so moving a project over is a search and replace; no component, prop or behaviour was altered.

### Changed

- **The package is `viracocha`.** Install it with `pnpm add viracocha` and import from `'viracocha'`, `'viracocha/icons/bootstrap'` and `'viracocha/tailwind.css'`.
- **Public types were renamed.** `RuneforgeConfig` is now `ViracochaConfig` and `RuneforgeStrings` is now `ViracochaStrings`.
- **CSS custom properties start with `--viracocha-`** instead of `--runeforge-` (`--viracocha-crud-max-width`, `--viracocha-form-max-width`, `--viracocha-crud-title-size`, `--viracocha-breadcrumb-font-size`, `--viracocha-breadcrumb-icon-size`, `--viracocha-tree-max-height` and `--viracocha-sticky-header-top`). A stylesheet that still sets the old names loses those overrides without any error.
- **New logo.**

### Migrating from `runeforge`

1. Replace the dependency: `pnpm remove runeforge && pnpm add viracocha`.
2. Replace `runeforge` with `viracocha` in imports, including `runeforge/tailwind.css` and `runeforge/icons/bootstrap`.
3. Rename `RuneforgeConfig` and `RuneforgeStrings` to `ViracochaConfig` and `ViracochaStrings`.
4. Rename every `--runeforge-*` custom property in your CSS and in `style` attributes to `--viracocha-*`.
