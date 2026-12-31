# Folio Universal (`v1.0.0`)

Standalone, offline single-file document reader built into `Folio_Universal.html` (**under 1,000,000 bytes**, including bundled libraries). Open it directly in any modern browser with no server, installer, or internet connection required.

## Features

- **Markdown (`.md`, `.markdown`, `.mdown`):** Headings, lists, tables, task lists, links, images, safe HTML (including `<details>/<summary>`), and rule-based heading folding.
- **Plain text (`.txt`, `.json`, `.ini`, `.log`, `.csv`, `.yaml`, `.xml`, `.html`, `.css`, `.js`, `.ts`, etc.):** Literal text with preserved whitespace and automatic UTF-8 / UTF-16 BOM detection (Windows-1250 fallback).
- **DOCX (`.docx`):** Converted in a Web Worker via Mammoth into a unified reading style with headings, lists, tables, and embedded images.
- **Legacy DOC (`.doc`):** Text extraction via `word-extractor` without original formatting.
- **PDF (`.pdf`):** Page-by-page rendering via PDF.js, bookmark/page navigation, password prompt, and searchable text layer (no OCR).
- **Compact Library (`▤`):** Stores up to 10 documents in IndexedDB (up to 4 pinned). Unchanged re-opened files reuse stored bytes; DOCX stays uncompressed (already ZIP). Includes JSON backup export/restore and persistent storage request.
- **Navigation & Reading Controls:** Virtualized rendering for huge files, full-document search (`Ctrl+F`), content-weighted chapter timeline with jump markers and saved-position bookmark, light/dark themes, global darkness slider, font sizing, wide mode, fullscreen reading (`⛶`), and mobile-friendly drawer (`☰`).
- **Switchable English / Czech UI:** Defaults to **English (`en`)** on first launch. Click the `EN / CS` toggle in the top bar to switch instantly between English and Czech; preference is saved in `localStorage` under `folio_language`.

## Updates

### v1.0.0
- Added full switchable English (default) / Czech localization (`i18n.js`) across the shell, dialogs, reader options, navigation, timeline, library, errors, PDF labels, built-in guide, and boot screen.
- Added compact `EN / CS` toolbar switcher persisted in `localStorage` (`folio_language`).
- Added semver metadata (`FOLIO_VERSION = "1.0.0"`, `<meta name="version" content="1.0.0">`, sidebar & Help footer indicator).
- Hardened backup import validation (rejects empty names and non-object states; allowlists metadata fields to avoid prototype injection or missing-`kind` crashes), guarded PDF aspect ratios, and tightened file extension extraction.
- Kept original `Folio_fullscreen_v3.html` untouched and kept `Folio_Universal.html` under the 1,000,000-byte limit.

## Build & Test

Requires Python 3 and Node.js (with `terser` in `build-tools/node_modules`).

```powershell
# Rebuild Folio_Universal.debug.html and standalone Folio_Universal.html (< 1,000,000 bytes)
python build_universal.py

# Syntax-check JS modules
node --check i18n.js
node --check universal.js
node --check navigation.js
node --check reader-options.js

# Run Playwright verification suite (requires Edge + Playwright)
node test_universal.cjs
node test_extended.cjs
node test_navigation.cjs
node test_bookmark.cjs
node test_reader_options.cjs
node test_timeline_layout.cjs
```

## Notes & Limitations

- Distribute only `Folio_Universal.html`; all other files are sources, licenses, and tests.
- Browser storage belongs to the browser/path and is not a permanent backup — use **Export library / Restore backup** to migrate or back up.
- External images in Markdown require internet access; documents themselves are never uploaded anywhere.
- Packed build requires `DecompressionStream` support in the browser.
- File size limit is 200 MB (practical limit depends on device memory).
- Legacy Czech documentation is preserved in `CTI_ME.md`.
