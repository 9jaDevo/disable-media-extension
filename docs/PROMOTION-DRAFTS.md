# Promotional drafts — approval required

Do not publish until the maintenance PR is merged and a manual installation check is complete.

## LinkedIn

I’m maintaining Disable Media, a small browser extension for calmer pages: hide distracting images/GIFs and pause videos using a popup, context menu, or your own keyboard shortcuts. The maintenance update simplifies permissions, fixes conflicting controls, and documents what it actually does. It hides media; it does not promise to prevent downloads. I’d welcome feedback from Chromium extension developers and people who prefer less visual distraction. Source: https://github.com/9jaDevo/disable-media-extension — if you find it useful, consider giving it a star.

#BrowserExtensions #JavaScript #OpenSource #DigitalWellbeing

Visual: attach [the actual popup screenshot](popup.png); alt text: Disable Media popup with four labelled media controls.

## Reddit

Title: I maintain a small Chromium extension to hide distracting media — looking for practical feedback

I’m the maintainer of Disable Media. It hides images/GIF URLs and pauses HTML videos, with globally saved preferences. There is no account or analytics. It is a source-loaded Manifest V3 extension, not a network blocker, and cross-origin embeds/shadow DOM are limitations. I’m looking for feedback on usability and compatibility, especially interactions between all-media and individual controls. Source and installation: https://github.com/9jaDevo/disable-media-extension. If it solves a problem for you, a star is appreciated.

Check each community’s self-promotion rules first; post only where project feedback is welcome. Do not cross-post identical messages broadly.

## Developer community / DEV draft

Title: Fixing conflicting media controls in a small Manifest V3 extension

The interesting maintenance problem was state drift: popup CSS, startup scripts and context menus each controlled media differently. The fix uses synced preferences as the single source of truth and storage change events to update open pages. CSS handles visibility; video playback is paused explicitly, never automatically resumed. I also removed unused permissions and replaced README claims about unimplemented features with documented limits. Review the code and try it: https://github.com/9jaDevo/disable-media-extension. If useful, consider starring the project. Disclosure: these maintenance changes and this draft were prepared with AI assistance.
