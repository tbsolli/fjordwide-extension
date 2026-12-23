<p align="center">
  <img src="banner.png" width="900" alt="Fjordwide — Ultrawide for YouTube">
</p>

<p align="center">
  <strong>Fill your ultrawide screen without stretching the picture.</strong><br>
  <a href="https://tbsolli.github.io/fjordwide/">Try the demo</a> ·
  <a href="https://chromewebstore.google.com/detail/fjordwide-ultrawide-for-y/cdjlmcpjjpecnjgpfeknbcgaohplaole"><strong>Add to Chrome</strong></a> ·
  <a href="#install-from-source">Install from source</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="https://tbsolli.github.io/fjordwide/privacy.html">Privacy</a> ·
  <a href="https://github.com/tbsolli/fjordwide-extension/issues">Get help</a> ·
  <a href="https://tbsolli.github.io/">All projects</a>
</p>

When a widescreen video is uploaded inside a 16:9 frame, fullscreen playback on an ultrawide monitor can leave black bars on all four sides. Fjordwide detects those bars and zooms in while preserving the original proportions.

**New in 1.2.4** — The player icon stays white in every active mode and is easier to spot when switched off. [See all changes](CHANGELOG.md).

## At a glance

| Browser | Installation | Privacy |
| --- | --- | --- |
| Chrome · Manifest V3 | Free · Chrome Web Store or manual | Local video framing and local settings |

## Install from Chrome Web Store

**[Add Fjordwide to Chrome](https://chromewebstore.google.com/detail/fjordwide-ultrawide-for-y/cdjlmcpjjpecnjgpfeknbcgaohplaole)** — the easiest way to install the published extension.

## Install from source

1. [Download the source ZIP](https://github.com/tbsolli/fjordwide-extension/archive/refs/heads/main.zip) and extract it to a folder you can keep.
2. Open `chrome://extensions` in Chrome and enable **Developer mode**.
3. Click **Load unpacked** and choose the extracted folder containing `manifest.json`.
4. Refresh YouTube, play a video and enter fullscreen. **Auto** is on by default.

No build tools or dependencies are needed. To update, replace the files in the same folder, click **Reload** on the extension card and refresh YouTube.

## Choose your framing

Click the wide-screen icon beside YouTube’s settings gear or open the toolbar popup. Double-click the player icon to switch between Off and your last active mode.

| Mode | When to use it |
| --- | --- |
| **Auto** | Detect widescreen footage on displays at least twice as wide as they are tall. Ordinary 16:9 footage keeps its original framing. |
| **Always fill** | Fill the screen even with standard video. Some edges may be cropped. |
| **Custom** | Set zoom from 100% to 200% and move the picture vertically within the available crop. |
| **Off** | Restore YouTube’s original sizing. |

![Local 21:9 demo comparing a letterboxed frame with Auto enabled and disabled](preview.png)

### Fullscreen shortcuts

| Keys | Action |
| --- | --- |
| <kbd>Shift</kbd> + <kbd>U</kbd> | Toggle Fjordwide |
| <kbd>Shift</kbd> + <kbd>←</kbd> or <kbd>→</kbd> | Zoom out or in by five percentage points |
| <kbd>Shift</kbd> + <kbd>↑</kbd> or <kbd>↓</kbd> | Move the picture up or down |

The arrow shortcuts switch to Custom. **Reset defaults** returns to Auto and clears custom framing.

<details>
<summary><strong>Still seeing black bars?</strong></summary>

Make sure the video is playing in fullscreen on www.youtube.com. Allow a few seconds for Auto to detect the bars. Dark scenes, embedded captions and protected streams can interfere with detection. Try Custom and increase the zoom until the bars disappear. Vertical adjustment works once the picture extends beyond the top and bottom of the screen.

</details>

## Privacy and permissions

Fjordwide runs on `https://www.youtube.com/*` so it can follow navigation between videos and add the player control. Auto checks small video frames in memory on your device. It saves no frames or viewing history and sends no data to external services.

The `storage` permission saves your mode, last enabled mode, zoom and vertical offset locally. [Read the privacy notice](https://tbsolli.github.io/fjordwide/privacy.html).

## Contributing

[Report a bug](https://github.com/tbsolli/fjordwide-extension/issues/new) with your browser version, display resolution, selected mode and steps to reproduce it. Remove private details from screenshots.

For code changes, see [CONTRIBUTING.md](CONTRIBUTING.md) for the source layout and test checklist.

## License

[MIT](LICENSE). Fjordwide is an independent project unaffiliated with Google or YouTube.
