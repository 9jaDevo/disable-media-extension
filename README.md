# Disable Media

A small Manifest V3 browser extension for hiding distracting images and GIFs and pausing videos. No build step, account, analytics, or remote scripts.

![Disable Media popup](docs/popup.png)

## What it does

- Hide HTML images or GIF URLs, pause and hide HTML videos, or hide all supported media.
- Apply saved preferences across open HTTP/HTTPS pages through browser storage events.
- Toggle the same settings from the popup, page context menu, or user-assigned shortcuts.
- Apply rules to dynamically inserted elements; leave page layout space intact.

**This is a visibility and playback control, not a network blocker.** Hidden resources may still download. Bandwidth savings are not guaranteed. Disabling video blocking does not automatically resume playback.

## Download v1.1.0

[Download the installable extension ZIP](https://github.com/9jaDevo/disable-media-extension/releases/download/v1.1.0/disable-media-extension-v1.1.0.zip) · [Release notes and verification limits](https://github.com/9jaDevo/disable-media-extension/releases/tag/v1.1.0)

Extract the ZIP before using Load unpacked. This is a source-loaded extension, not a signed store package.

## Install from source

1. Download [the main branch ZIP](https://github.com/9jaDevo/disable-media-extension/archive/refs/heads/main.zip) and extract it, or run:
   `git clone https://github.com/9jaDevo/disable-media-extension.git`
2. In Chrome, open `chrome://extensions` (Edge: `edge://extensions`).
3. Enable **Developer mode**, select **Load unpacked**, and select the extracted folder containing `manifest.json`.
4. Pin **Disable Video and Image**, then reload web pages already open before installation.

After updating source files, click **Reload** on the extension card and reload the test page. No npm installation is required to use it.

## Use

Open the popup and select the media types to hide. Settings apply globally across supported tabs; **Disable All Media** overrides the individual options. Disable that option before expecting individual types to reappear. Right-click a supported page to toggle the same saved settings.

Assign keyboard shortcuts at `chrome://extensions/shortcuts` (Edge: `edge://extensions/shortcuts`). Commands are initially unbound to avoid stealing browser shortcuts.

## Scope and limitations

- Designed for Chromium browsers supporting Manifest V3. Automated Chromium checks are documented in the PR; Chrome/Edge device acceptance is a separate manual check. Firefox/Safari are not supported by this package.
- Browser-internal pages, extension stores, PDFs, cross-origin frames and shadow DOM are not covered. Content scripts run in the top frame only.
- GIF detection uses an image URL ending in .gif, or .gif before a query/fragment. Animated WebP/APNG and extensionless animated URLs are not detected.
- Inline background images are hidden with their containing element; stylesheet-defined backgrounds are not targeted. All Media includes SVG/canvas/images/videos, but does not mute audio-only players or embedded cross-origin players.
- No site allowlist/blocklist, automatic connection detection, or dark-mode switch is implemented.

## Privacy and permissions

The extension's source makes no network requests and collects no browsing history. It uses **storage** for four boolean preferences and **contextMenus** for page menu commands. Preferences use Chrome sync storage and may sync through your browser account when enabled. Static content scripts match HTTP/HTTPS pages so saved rules can apply without opening the popup; this grants page access. No tabs, scripting, webNavigation, or separate host permissions are requested.

## Development and contributions

Run JavaScript syntax checks with `node --check content.js`, `node --check background.js`, and `node --check popup.js`. Run regression checks with `node tests/regression.cjs`. See [audit and manual checks](docs/AUDIT.md).

[Report a bug](https://github.com/9jaDevo/disable-media-extension/issues) with browser/version, a minimal example, selected options, and expected/actual results. Never include private browsing data. Keep PRs focused; include reproduction and verification steps.

## License

[MIT](LICENSE). Copyright (c) 2026 Michael Akinwumi. Ownership of the code and icons and MIT licensing intent were explicitly confirmed by the owner on 2026-12-07.

If this project makes browsing more comfortable, a [star on GitHub](https://github.com/9jaDevo/disable-media-extension) helps others discover it.
