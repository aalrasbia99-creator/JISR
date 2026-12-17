# JISR | جِسر

**Access for everyone — التقنية جسراً للجميع.**

An inclusive bilingual browsing experience designed to make digital content easier to access, read, and navigate.

JISR is an accessibility dashboard and Chrome extension that provides customizable accessibility tools, including text scaling, read-aloud, high-clarity colors, display modes, keyboard focus support, color-vision simulations, and one-click accessibility profiles.

---

## Project Versions

JISR consists of two independently versioned components:

| Component | Current version |
|---|---:|
| Accessibility Dashboard | **0.6.3** |
| Chrome Extension | **0.5.5** |

The dashboard and Chrome extension maintain separate version numbers because they are developed and packaged independently.

## 1. Project Overview

JISR aims to improve the digital browsing experience by providing users with practical accessibility adjustments in a simple, bilingual interface.

The project consists of two main components:

- **Accessibility Dashboard:** A responsive Arabic/English interface with interactive accessibility controls and a live preview.
- **Chrome Extension:** A Manifest V3 browser extension that applies supported accessibility adjustments to the active browser tab.

JISR is designed to support a more inclusive browsing experience while allowing users to personalize settings according to their preferences.

## 2. Brand Identity

- **Product name:** JISR | جِسر
- **Tagline:** Access for everyone — التقنية جسراً للجميع.
- **Visual direction:** Premium, minimal design using warm ivory backgrounds, dark forest green, copper accents, and soft sage details.

### Brand Colors

| Color | Hex Code |
|---|---|
| Forest Green | `#183B36` |
| Copper | `#A65335` |
| Ivory | `#F4EFE5` |
| Sage | `#A9C9B8` |

### Logo System

JISR uses two logo variations to maintain visibility across different backgrounds:

- **Light logo:** `assets/jisr-mark.svg` — used on the dark forest-green dashboard sidebar.
- **Dark logo:** `assets/jisr-mark-dark.svg` — used as the browser tab favicon on light backgrounds.
- **Chrome extension icons:** Available in 16 × 16, 48 × 48, and 128 × 128 PNG formats inside `extension/icons/`.
- **Brand documentation:** `BRAND-GUIDE.md`

The dashboard and Chrome extension follow a unified visual identity.

## 3. Key Features

### Accessibility Dashboard

- Arabic and English interface.
- Adjustable text size.
- Text-to-speech using the browser's Web Speech API.
- High-contrast display mode.
- Color-safe palette.
- Protanopia, Deuteranopia, and Tritanopia preview simulations.
- Reading mode.
- Visible keyboard focus support.
- Four one-click accessibility profiles.
- Live accessibility preview.
- Local preference saving and restoration.
- Responsive desktop, tablet, and mobile layouts.

### Chrome Extension

- Browser-based accessibility controls.
- Text scaling on the active tab.
- High-contrast and color-safe settings.
- Reading focus.
- Keyboard focus support.
- Four accessibility profiles.
- Color-vision simulation previews.
- Read-aloud and stop-reading controls.
- Arabic and English popup interface.
- Local preference storage using Chrome Storage API.
- Restoration of saved accessibility settings when the popup opens.
- Dedicated extension icons in multiple sizes.

## 4. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Dashboard structure |
| CSS3 | Responsive layout and visual styling |
| JavaScript | Interface behavior and accessibility features |
| Chrome Extension API | Browser extension functionality |
| Chrome Storage API | Extension preference persistence |
| Web Speech API | Read-aloud functionality |
| SVG | Logo and color-vision preview filters |
| Lighthouse | Automated accessibility auditing |

No JavaScript build framework or compilation step is required.

## 5. Project Structure

```text
JISR-Release/
│
├── index.html
├── styles.css
├── app.js
│
├── js/
│   ├── config.js
│   ├── storage.js
│   ├── speech.js
│   └── profiles.js
│
├── assets/
│   ├── jisr-mark.svg
│   └── jisr-mark-dark.svg
│
├── extension/
│   ├── manifest.json
│   ├── popup.html
│   ├── popup.css
│   ├── popup.js
│   └── icons/
│       ├── icon16.png
│       ├── icon48.png
│       └── icon128.png
│
├── README.md
├── BRAND-GUIDE.md
├── CHANGELOG.md
└── .gitignore
```

### JavaScript Module Responsibilities

The dashboard separates its responsibilities into four independent modules.

| File | Responsibility |
|---|---|
| `config.js` | Arabic and English translations and dashboard accessibility presets |
| `storage.js` | Saving, validating, and restoring dashboard preferences |
| `speech.js` | Read-aloud, speech speed, voice selection, and speech error handling |
| `profiles.js` | Applying accessibility profiles and updating their interface states |
| `app.js` | Dashboard state, DOM interaction, event handling, and coordination between modules |

### Script Loading Order

The order of JavaScript files in `index.html` is important because each module must be available before the dashboard uses it.

```html
<script src="js/config.js"></script>
<script src="js/storage.js"></script>
<script src="js/speech.js"></script>
<script src="js/profiles.js"></script>
<script src="app.js"></script>
```

## 6. Run the Dashboard

No build tools are required.

1. Download or clone the project repository.
2. Open a terminal or Command Prompt inside the project folder.
3. Start a local development server:

```bash
py -m http.server 8000
```

4. Open the following address in your browser:

```text
http://localhost:8000
```

5. Switch between Arabic and English.
6. Explore the accessibility tools and accessibility profiles.
7. Reload the page to verify that saved preferences are restored.

The Python server is a convenient local testing option; the dashboard does not require a backend service.

## 7. Load the Chrome Extension

1. Open `chrome://extensions` in Google Chrome or a Chromium-based browser.
2. Enable **Developer mode**.
3. Select **Load unpacked**.
4. Choose the project's `extension` folder.
5. Open a supported website.
6. Select the JISR extension icon from the browser toolbar.
7. Try the available accessibility controls.

The extension uses the following Manifest V3 permissions:

- `activeTab`
- `scripting`
- `storage`

The extension defines its toolbar and application icons through `manifest.json`, using the 16 × 16, 48 × 48, and 128 × 128 icon files.

The extension applies supported adjustments to supported active web pages after user interaction.

Some restricted browser pages, including Chrome Web Store pages and internal `chrome://` pages, do not allow script injection.

Access to local file URLs is disabled in the tested Chrome extension settings.

## 8. Accessibility Profiles

JISR provides four bilingual accessibility presets.

| Profile | Configuration |
|---|---|
| Visual Clarity | 115% text, high contrast, and color-safe palette |
| Comfortable Reading | 120% text and reading mode |
| Quiet Focus | 110% text, reading mode, and color-safe palette |
| Keyboard Navigation | 110% text and a stronger visible focus indicator |

Users can apply a profile with one action and customize individual settings afterward.

Manual changes update the active profile indicator to Custom settings.

Dashboard profiles use the dashboard's local preference storage. Extension profiles use Chrome's local extension storage.

The dashboard and extension currently maintain separate settings and do not synchronize preferences.

## 9. Keyboard Shortcuts

The dashboard supports the following keyboard shortcuts:

| Shortcut | Function |
|---|---|
| `Ctrl + Alt + Shift + M` | Start or stop read-aloud |
| `Ctrl + Alt + Shift + H` | Toggle high contrast |
| `Ctrl + Alt + Shift + O` | Reset display settings |

Shortcuts are ignored while the user is typing in an editable control.

The shortcuts are registered in the capture phase to reduce interference from page-level keyboard handlers.

## 10. Read-Aloud and Voice Availability

JISR uses the browser's Web Speech API for text-to-speech.

The selected interface language determines the requested speech language:

- Arabic: `ar-SA`
- English: `en-US`

The browser uses voices made available by the operating system and browser environment.

Voice availability varies depending on the device, operating system, browser, and installed speech packages.

**Current testing note:**

- English read-aloud has been tested successfully on the dashboard and Chrome extension.
- Arabic read-aloud could not be verified on the current Windows test device because Chrome did not return an available Arabic voice.
- The Arabic and English interfaces remain supported.
- Windows Narrator was manually tested reading JISR content in both Arabic and English.

Read-aloud is an additional convenience feature. It does not replace dedicated screen readers such as NVDA, VoiceOver, or TalkBack.

## 11. Color Accessibility and Simulation

JISR includes three color-vision preview modes:

- Protanopia
- Deuteranopia
- Tritanopia

The simulation filters are based on the severity-1.0 linear-RGB matrices published by Machado, Oliveira, and Fernandes (2009).

These simulations are intended to help inspect visual content under different color-vision conditions. They are not medical diagnostic tools or universal color correction systems.

The color-safe palette is a separate readability enhancement and should not be confused with color-vision deficiency simulation.

The dashboard also uses text labels and symbols alongside status colors to avoid relying on color alone.

## 12. Local Settings and Privacy

Dashboard preferences are stored locally in the current browser profile on the current device.

The dashboard uses browser local storage to preserve settings such as:

- Interface language.
- Text size.
- Display mode.
- Color palette.
- Color-vision preview mode.
- Reading speed.
- Active accessibility profile.

The Chrome extension uses `chrome.storage.local` for its own preferences.

Settings are not synchronized between the dashboard and extension, browsers, or devices.

No user account or backend service is required for the current prototype.

## 13. Accessibility and Quality Testing

JISR incorporates accessibility-related design practices, including:

- Semantic HTML5 landmarks.
- Accessible interface labels.
- Skip navigation link.
- Visible keyboard focus indicators.
- ARIA states and live status messages.
- Reduced-motion preferences.
- Text labels and symbols in addition to color.
- Responsive layouts.

### Lighthouse Results

The latest reported local Lighthouse accessibility tests for Dashboard version 0.6.3 achieved:

| Test environment | Accessibility score |
|---|---:|
| Desktop | 100/100 |
| Mobile | 100/100 |

These results represent automated accessibility checks only. Lighthouse cannot detect every accessibility issue and does not certify full WCAG compliance.

### Manual Testing

Manual testing has included:

- Keyboard-only navigation using Tab, Shift + Tab, and Enter.
- Visible focus indicators.
- Windows Narrator screen-reader testing.
- Accessible control names and descriptions.
- Reading order and navigation between interface elements.
- Screen-reader announcements of control states.
- Arabic and English interface reading.
- Dashboard accessibility profile behavior.
- Keyboard shortcut operation.
- Preference persistence after page reload.
- Chrome extension text scaling, display modes, and color-vision simulations.
- Chrome extension read-aloud and stop-reading controls.
- Extension Reset behavior.

The dashboard and extension were tested on supported web pages. Restricted Chrome pages are excluded from extension script-injection testing.

Further testing with additional assistive technologies and systematic WCAG 2.2 AA evaluation remains recommended.

## 14. Current Prototype Scope and Limitations

JISR is an evolving accessibility prototype.

The dashboard controls currently update the built-in preview. The Chrome extension applies supported settings to the active browser tab.

Current limitations and future development areas include:

- Arabic read-aloud depends on an available Arabic system voice.
- Dashboard and extension preferences are not synchronized.
- Per-site preference management is not yet implemented.
- Deeper page-structure navigation remains a future development goal.
- Additional screen-reader testing is required.
- Full WCAG 2.2 AA verification has not yet been completed.

## 15. Development History

| Version | Development update |
|---|---|
| v0.3.1 | Extension text scaling and color-safe palette refinements |
| v0.4.0 | Four bilingual accessibility profiles |
| v0.5.0 | Color-vision simulation modes |
| v0.5.2 | Accessibility audit refinements |
| v0.5.3 | Contrast improvements |
| v0.5.4 | Mobile navigation accessibility improvements |
| v0.6.0 | Separation of static configuration into `config.js` |
| v0.6.1 | Separation of preference storage into `storage.js` |
| v0.6.2 | Separation of speech functionality into `speech.js` |
| v0.6.3 | Separation of accessibility profile management into `profiles.js` |

The Chrome Extension currently remains at version 0.5.5, independently of the dashboard version.

### Unversioned Maintenance Updates

The following maintenance updates do not change the independently assigned component versions:

- Introduced light and dark logo variations.
- Updated the dashboard sidebar branding.
- Updated the browser tab favicon.
- Updated Chrome extension icons.
- Refined the browser theme color.
- Updated bilingual extension descriptions.
- Refined project documentation.

See `CHANGELOG.md` for detailed development and maintenance notes.

## 16. Suggested Future Milestones

1. Improve Arabic speech availability and test additional system voices.
2. Add optional per-site accessibility preferences.
3. Explore profile synchronization between the dashboard and extension.
4. Expand keyboard-only and assistive-technology testing.
5. Review contrast ratios, focus order, zoom, and reflow against WCAG 2.2 AA.
6. Improve project documentation and prepare a demonstration environment.

## 17. Research References

Machado, G. M., Oliveira, M. M., & Fernandes, L. A. F. (2009). A Physiologically-based Model for Simulation of Color Vision Deficiency. *IEEE Transactions on Visualization and Computer Graphics*, 15(6), 1291–1298.

https://doi.org/10.1109/TVCG.2009.113

W3C Web Accessibility Initiative (WAI). Understanding WCAG 2.2, Success Criterion 1.4.1: Use of Color.

https://www.w3.org/WAI/WCAG22/Understanding/use-of-color

---

**JISR | جِسر**

**Access for everyone — التقنية جسراً للجميع.**