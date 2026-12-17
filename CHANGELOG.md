# Changelog

All notable changes to the JISR project are documented in this file.

The project contains two independently versioned components:

| Component | Current Version |
|---|---:|
| Accessibility Dashboard | 0.6.3 |
| Chrome Extension | 0.5.5 |

No version numbers were changed during the December 2026 maintenance and testing activities.

---

## Earlier Maintenance Updates

### Keyboard Shortcut Reliability Update

- Replaced the original `Alt`-only shortcuts with `Ctrl + Alt + Shift` combinations to reduce conflicts with browser and operating-system menus.
- Updated the on-screen shortcut guide and help text in Arabic and English.
- Registered the shortcut listener in the capture phase and used physical key codes for more predictable key handling across keyboard layouts.
- Disabled global shortcuts while focus is in editable controls so typing is not interrupted.

### Read-Aloud Shortcut Adjustment

- Changed the read-aloud shortcut from `Ctrl + Alt + Shift + R` to `Ctrl + Alt + Shift + M` because browsers reserve `Ctrl + R` for reload in some contexts.
- Updated the dashboard hint, bilingual help text, and README to match.

### Local Settings Persistence Update

- Added validated local-storage persistence for language, text size, display mode, color palette, and speech speed.
- Restores saved preferences on startup and after reloading the dashboard.
- Persists changes made through buttons and keyboard shortcuts, including reset actions.
- Shows a clear save error if browser storage is unavailable.
- Documented the same-browser and same-device scope of local preferences.

### Mobile Responsive Layout Refinement

- Replaced the fixed icon-only side rail with a compact horizontal header on phone-sized screens to give the content its full width.
- Reflowed the live preview into a vertical layout on small screens and removed the decorative illustration from the narrow preview.
- Moved the preview footer into normal document flow so it no longer overlaps the sample text or call-to-action.
- Added smaller-screen spacing and navigation adjustments for 360px-wide devices.

---

## 0.2.0 – Browser Extension Text Scaling Fix

- Scales computed font sizes on page elements instead of changing only the root font size.
- Handles dynamically inserted page content with a MutationObserver.
- Prevents repeated scaling from compounding and restores original text styles on Reset.
- Persists extension text-size and language preferences with `chrome.storage.local`.

## 0.3.0 – Color-Safe Palette Fix

- Expanded the browser extension color-safe palette beyond links and buttons.
- Added readable page and background colors, clearer heading and body text colors, underlined links, distinct controls, visible focus outlines, and highlighted content styling.
- The palette can now be toggled off to restore the website's original styling.

## 0.3.1 – Color-Safe Toggle Injection Fix

- Fixed the extension toggle so it injects the complete shared accessibility stylesheet instead of a reduced set of color rules.
- Color-safe now visibly updates the document and body backgrounds, general text, headings, links, controls, focus outlines, and code surfaces.
- Kept color, contrast, and reading styles in one CSS builder to prevent the popup and text-scaling flows from applying different styling rules.

## 0.4.0 – Accessibility Profiles

- Replaced the "Soon" navigation placeholder with a functional Access Profiles section.
- Added Visual Clarity, Comfortable Reading, Quiet Focus, and Keyboard Navigation presets.
- Added bilingual profile labels, active-state feedback, and local persistence.
- Manual changes are reflected as Custom settings.
- Added a stronger focus ring when the Keyboard Navigation profile is active.
- Added the same four presets to the Chrome extension popup, including an explicit keyboard-focus mode.

## 0.5.0 – Color Vision Simulation

- Added Protanopia, Deuteranopia, and Tritanopia simulation previews to the dashboard and Chrome extension.
- Used Machado et al. (2009) severity-1.0 matrices in linear RGB for the simulation filters.
- Added a visible disclaimer that simulation is for preview and testing only, not diagnosis or correction.
- Added a sample status legend that communicates states using text and symbols as well as color.
- Added local persistence for the selected extension preview mode and a reset path that restores the page's previous inline filter.

## v0.5.1 – 2026-12-14 – Lighthouse ARIA Refinement

- Addressed a Lighthouse ARIA prohibited-attribute finding involving the hidden SVG filter-definition container.
- Updated the SVG filter-definition markup while retaining the color-vision simulation filters.
- Identified the need for a further ARIA refinement following the initial change.

## v0.5.2 – 2026-12-14 – Lighthouse ARIA Follow-Up

- Updated the SVG filter-definition container to use `aria-hidden="true"` without an explicit presentational role.
- Removed embedded ARIA role and label references from the decorative logo SVG; the containing home link already provides the accessible name.
- Removed the `aria-label` from the decorative `.status-dot` span and marked the dot as hidden from assistive technology; the adjacent extension description communicates the development status in text.
- Kept all color-vision simulation filters and visual styling unchanged.
- Documented the need to re-run Lighthouse to verify the reported SVG and status-dot findings.

## v0.5.3 – 2026-12-14 – Contrast Refinement

- Darkened low-contrast secondary text across the dashboard, including navigation labels, helper text, tool descriptions, preview captions, profile tags, and footer text.
- Darkened small decorative labels and selected icon colors where they were too pale against their surfaces.
- Kept the primary brand colors and the three color-vision simulation modes intact.
- Removed the faded opacity treatment from Reading-mode navigation text so links remain readable.
- Improved muted labels and notes in the Chrome extension popup.
- Recorded the contrast remediation for follow-up Lighthouse testing and manual verification.

## v0.5.4 – Mobile Navigation Accessible Names

- Kept the four compact mobile and tablet navigation labels in the accessibility tree instead of hiding them with `display: none`.
- Visually clipped the labels at narrow breakpoints while preserving their text as each link's accessible name.
- Kept the icon-only compact appearance and existing desktop layout unchanged.
- Bumped the Chrome extension package version to 0.5.4.
- Documented the need to re-run Lighthouse at mobile sizes and manually verify navigation labels with a screen reader.

## v0.6.0 – Dashboard Configuration Separation

- Moved bilingual dashboard copy and the four dashboard accessibility-profile presets from `app.js` into `js/config.js`.
- Added an explicit configuration-load guard so a missing or incorrectly ordered config script produces a clear diagnostic.
- Updated `index.html` to load configuration before dashboard behavior.
- Kept the dashboard behavior, styles, and Chrome extension runtime unchanged in this first refactoring step.

## v0.6.1 – Dashboard Storage Module Separation

- Extracted dashboard preference persistence into `js/storage.js`.
- Added validated preference restoration with default values for unsupported or invalid settings.
- Added dedicated read and save methods through `window.JISR_STORAGE`.
- Updated `app.js` to delegate storage operations to the new module.
- Added a configuration and storage service availability check before dashboard initialization.
- Preserved local preference persistence using the current browser profile.

## v0.6.2 – Speech Service Separation

- Extracted text-to-speech functionality from `app.js` into `js/speech.js`.
- Added a dedicated speech service exposed through `window.JISR_SPEECH`.
- Separated speech playback, stopping, speaking-state checks, and speech error handling.
- Added language-aware voice selection and reading-speed configuration.
- Updated `app.js` to communicate with the speech service through callbacks.
- Updated the script loading order in `index.html`.
- Tested English read-aloud, speech stopping, reading speed changes, and the keyboard shortcut.
- Arabic read-aloud could not be verified on the test device because no Arabic voices were returned by the browser.

## v0.6.3 – Accessibility Profile Controller Separation

- Extracted accessibility profile management into `js/profiles.js`.
- Added a dedicated controller exposed through `window.JISR_PROFILES`.
- Separated profile application, active-profile state updates, and accessibility button updates from `app.js`.
- Kept the four profile presets in `js/config.js`.
- Updated `app.js` to coordinate dashboard state with the profile controller.
- Updated the script loading order in `index.html`.
- Tested all four dashboard accessibility profiles and profile persistence after page reload.
- Reported Lighthouse Accessibility scores of 100/100 on Desktop and Mobile.
- Checked the browser Console after reloading the dashboard; no new red errors were observed.

---

# Unversioned Maintenance Updates – 2026-12-15

These updates document maintenance and testing performed after the existing dashboard and extension versions. They do not introduce new version numbers.

## Dashboard Visual Identity Refinement

- Updated the dashboard visual identity to a premium, minimal design.
- Introduced warm ivory backgrounds, dark forest green, copper accents, and soft sage details.
- Updated the dashboard styling to use the new brand palette.
- Refined the accessibility tool cards and their spacing.
- Improved the responsive layout for desktop, tablet, and mobile screens.
- Kept the dashboard's existing JavaScript functionality and accessibility tools.

### Brand Color Palette

| Color | Hex Value |
|---|---|
| Forest Green | `#183B36` |
| Copper | `#A65335` |
| Deep Copper | `#854129` |
| Ivory | `#F4EFE5` |
| Surface White | `#FFFDFA` |
| Sage | `#A9C9B8` |

## Dashboard Keyboard Shortcut Correction

- Fixed the reset-display keyboard shortcut.
- Replaced the `Digit0` key-code check with `KeyO` to match the documented shortcut.
- Confirmed the shortcut as `Ctrl + Alt + Shift + O`.
- Kept the read-aloud shortcut (`M`) and high-contrast shortcut (`H`) unchanged.
- Re-tested all three dashboard keyboard shortcuts.

### Final Dashboard Shortcuts

| Shortcut | Function |
|---|---|
| `Ctrl + Alt + Shift + M` | Start or stop read-aloud |
| `Ctrl + Alt + Shift + H` | Toggle high contrast |
| `Ctrl + Alt + Shift + O` | Reset display settings |

## Dashboard Functional Testing

Re-tested the dashboard after the visual identity refinement.

- Verified text-size increase, decrease, and reset controls.
- Tested the Color-safe palette and restoration of the standard palette.
- Tested Standard, High Contrast, and Reading display modes.
- Tested all four accessibility profiles.
- Verified Arabic and English language switching and text direction.
- Tested all three keyboard shortcuts.
- Verified that saved text-size preferences remain active after reloading the dashboard.

## Manual Accessibility Testing

Performed manual accessibility checks on the dashboard.

- Tested keyboard-only navigation using Tab, Shift + Tab, and Enter.
- Verified visible focus indicators.
- Tested Windows Narrator with dashboard content in Arabic and English.
- Checked that interactive controls have accessible names and that their functions are announced.
- Checked the logical reading and navigation order.
- Tested announcements for enabled and disabled accessibility states.
- Verified that Narrator reads Arabic and English content using the corresponding available system voices.

These tests represent practical manual checks and do not constitute formal accessibility certification.

## Chrome Extension Visual Identity Refinement

- Updated `extension/popup.css` to align the popup with the dashboard's new visual identity.
- Replaced the previous blue and cool-grey styling with warm ivory surfaces, forest-green controls, copper accents, and soft sage details.
- Refined tool cards, borders, buttons, profile controls, and select fields.
- Maintained readable text colors and visible keyboard focus indicators.
- Preserved Arabic and English popup support, including right-to-left layout.
- Kept the existing `popup.html` structure and `popup.js` behavior unchanged during the visual stylesheet refinement.

## Chrome Extension Functional Testing

Re-tested the extension after the popup visual update.

- Tested all four quick accessibility profiles.
- Verified text-size increase and decrease.
- Verified that Reset restores the default extension settings, including 100% text size and Normal vision.
- Tested High Contrast activation and deactivation.
- Tested Reading Focus on a content-rich article page.
- Tested Keyboard Focus and its visible focus indicator.
- Tested English read-aloud and the Stop Reading control.
- Verified Arabic and English popup language switching and layout direction.
- Tested Protanopia, Deuteranopia, and Tritanopia previews on a supported website.
- Confirmed that Normal vision restores the original website colors.
- Confirmed that saved extension settings are restored when the popup is opened on a supported page.

## Chrome Extension Permissions and Security Review

- Reviewed the Manifest V3 configuration.
- Confirmed that the extension continues to use only the following declared permissions:
  - `activeTab`
  - `scripting`
  - `storage`
- No `all_urls` or additional host permissions were added.
- Kept Incognito access disabled in the tested Chrome configuration.
- Disabled "Allow access to file URLs" in the local Chrome extension settings during testing.
- Confirmed that extension functionality continues to work on supported web pages.
- Verified that restricted Chrome internal pages, such as `chrome://` pages, do not support extension script injection.

The file-URL access setting is a local browser configuration and is not a change to the extension's manifest permissions.

## JavaScript and Performance Checks

- Inspected the extension popup Console during functional testing.
- Confirmed that no new red JavaScript errors appeared during the tested interactions on supported web pages.
- Tested page scrolling and navigation while accessibility settings were active.
- Observed normal page responsiveness without noticeable freezing or delay during the tested actions.
- Confirmed that the extension's color-vision simulation works on supported web pages.

## Current Version Information

The project continues to use separate version numbers for its two components:

| Component | Version | Status |
|---|---:|---|
| Accessibility Dashboard | `0.6.3` | Current |
| Chrome Extension | `0.5.5` | Current |

The December 2026 maintenance activities did not change either version number.

Future releases should review and update the relevant component's version independently when a new release is prepared.

---

# Unversioned Maintenance Updates – 2026-12-17

These updates document the latest branding, interface, and extension configuration maintenance. They do not introduce new version numbers.

## JISR Branding and Logo Refinement

- Introduced a new bridge-inspired JISR logo.
- Added a light logo variation for the dark forest-green dashboard sidebar.
- Added a dark logo variation for the browser tab favicon on light backgrounds.
- Updated the dashboard branding to use the new light logo.
- Updated the browser favicon to use the dark logo variation.
- Updated the Chrome extension logo and icon assets.
- Maintained the bilingual JISR brand name across the dashboard and extension.
- Preserved the established forest-green, copper, ivory, and sage brand palette.

### Logo Asset Files

| Asset | Purpose |
|---|---|
| `assets/jisr-mark.svg` | Light dashboard sidebar logo |
| `assets/jisr-mark-dark.svg` | Dark browser tab favicon |
| `extension/icons/icon16.png` | Small Chrome toolbar icon |
| `extension/icons/icon48.png` | Extension management and identification icon |
| `extension/icons/icon128.png` | High-resolution extension icon |

## Dashboard Browser Theme and Favicon Update

- Updated the HTML theme color to match the warm ivory background.
- Updated the browser tab favicon reference to use `assets/jisr-mark-dark.svg`.
- Added a cache-busting query parameter to the favicon reference to help browsers load the updated asset.
- Kept the dashboard sidebar logo linked to the light logo variation.
- Preserved the existing dashboard navigation and accessibility controls.

## Chrome Extension Manifest Icon Update

- Added an explicit `default_icon` configuration inside the Manifest V3 `action` property.
- Configured the 16 × 16, 48 × 48, and 128 × 128 PNG assets for the extension toolbar action.
- Kept the extension's general icon definitions in the `icons` property.
- Retained the existing extension permissions:
  - `activeTab`
  - `scripting`
  - `storage`
- Preserved the existing popup entry point and extension name.
- Kept the Chrome Extension version at `0.5.5`.

## Bilingual Interface Description Update

- Updated the Arabic browser-extension availability description.
- Updated the English browser-extension availability description.
- Aligned the default HTML description with the Arabic and English translations in `js/config.js`.
- Maintained Arabic and English language-switching functionality.
- Preserved the existing translation keys and dashboard behavior.

## README and Project Documentation Refinement

- Updated the README brand identity section to document the light and dark logo variations.
- Updated the project structure documentation to include the new logo assets.
- Documented the Chrome extension icon sizes.
- Clarified the separate dashboard and Chrome extension version numbers.
- Added the latest branding maintenance information without changing component versions.

## Version Preservation

The latest maintenance activities preserve the existing component versions:

| Component | Version | Status |
|---|---:|---|
| Accessibility Dashboard | `0.6.3` | Current |
| Chrome Extension | `0.5.5` | Current |

No version numbers were changed during the December 17, 2026 maintenance activities.

Future releases should update the relevant component's version independently when a new release is prepared.