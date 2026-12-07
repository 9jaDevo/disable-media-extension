# Maintenance audit — 2026-12-07

Inspected every tracked source/config file and icon inventory. Confirmed fixes: invalid URL permission removed; unused tabs/scripting/webNavigation permissions removed; duplicate script injection eliminated; all four commands implemented; context menus created on installation; popup controls labelled; shared storage controls synchronized; GIF rule no longer unhides images when image blocking is enabled; videos are never force-played; dynamic inserted videos are paused while blocking is active.

No dependencies, remote code, telemetry or application deployments introduced. Content script still requires broad HTTP/HTTPS page access. Mutation processing examines added subtrees and pauses videos only when needed; CSS handles image visibility without repeated full-document scans.

Manual release checks: load unpacked in current Chrome and Edge; check extension errors; verify four controls and commands; restart browser; open another tab; test sync failure/offline; verify context menus after service-worker suspension; verify protected pages; keyboard navigation and screen reader labels. Browser-level automated results must not be represented as a completed Chrome/Edge manual install.

Known limits: top frame only; no shadow-root traversal; no download blocking; no site exceptions; CSS-inline background container hiding; no automated assistive-technology assessment. Historical MIT declaration lacks a license file; owner resolution required.

## Release acceptance — 2026-12-07

- Node syntax, behavior regression and manifest checks pass.
- Microsoft Edge 158.0.4370.61 and Chromium 151.0.7922.34: actual MV3 load, service worker, popup save/reopen, image hide/restore, all-media behavior and saved preferences across navigation passed in isolated automated browser profiles.
- All four commands are registered and intentionally unbound. Command handlers toggle both directions and context menus share preferences in API-stub regression checks. Physical shortcut assignment/keypress and native context-menu clicks remain manual checks.
- Installed Chrome: automated side-loading did not expose a service worker within 8 seconds. No Chrome acceptance claimed. No browser protections were disabled to work around this.
- Browser-profile restart persistence and screen-reader acceptance remain untested.
- Owner explicitly confirmed ownership of code/icons and MIT licensing intent on 2026-12-07; LICENSE added. This supersedes the earlier missing-license finding above.
