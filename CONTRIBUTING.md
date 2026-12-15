# Contributing to Fjordwide

Use the [unpacked installation steps](README.md#install-from-source) to run your checkout. No package installation or build step is required.

## Source layout

| Files | Responsibility |
| --- | --- |
| [manifest.json](manifest.json) | Chrome Manifest V3 entry points, permissions and site scope |
| [player.js](player.js) | Frame sampling, scaling, position and shortcuts |
| [controls.js](controls.js) and [controls.css](controls.css) | Player button, tooltip and menu |
| [settings.js](settings.js) | Shared preferences and mode controls |
| [popup.html](popup.html) and [popup.js](popup.js) | Toolbar popup |

## Verify a change

1. Open [test.html](test.html) locally in Chrome with a wide viewport such as 1720 × 800. A viewport narrower than 2:1 disables Auto.
2. Scroll below the sample and check that all 29 checks show PASS. This page simulates video frames, fullscreen and Chrome storage.
3. Reload the unpacked extension and refresh YouTube. Check a standard 16:9 video, native widescreen footage and a letterboxed upload in fullscreen.
4. Check the tooltip, mode selection, keyboard shortcuts, double-click toggle and saved settings. Confirm the original framing returns after leaving fullscreen.
5. Navigate to another video without refreshing. Check that only one Fjordwide button appears.

Include the browser version, screen resolution and the checks you ran in your pull request. Explain any new permission or change to data handling. Keep samples free of personal information.
