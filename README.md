# Fjordwide

Watch widescreen YouTube videos in fullscreen on an ultrawide monitor. Fjordwide detects black bars and zooms the picture without stretching it.

[Interactive demo](https://tbsolli.github.io/fjordwide/) · [Privacy notice](https://tbsolli.github.io/fjordwide/privacy.html) · [Report a bug](https://github.com/tbsolli/fjordwide-extension/issues) · [MIT license](LICENSE)

![Fjordwide framing a letterboxed sample on a 21:9 display, with the extension off and in Auto mode](preview.png)

## Install from source

1. Download the [source ZIP](https://github.com/tbsolli/fjordwide-extension/archive/refs/heads/main.zip) and extract it, or clone this repository.
2. Open `chrome://extensions` in Chrome and enable **Developer mode**.
3. Choose **Load unpacked** and select the folder containing `manifest.json`.
4. Refresh any open YouTube tabs and enter fullscreen on www.youtube.com.

No build step or dependencies are required. After updating the files, reload the extension and refresh YouTube.

## Choose your framing

Click the wide-screen icon beside the player settings gear or open the extension popup. Double-click the player icon to toggle your last mode.

| Mode | What it does |
| --- | --- |
| Auto | Detects widescreen pictures on displays at least twice as wide as they are tall. Leaves ordinary 16:9 footage alone. |
| Always fill | Zooms to the screen edges. Some of the image may be cropped. |
| Custom | Adjusts zoom from 100% to 200%. Move the picture vertically within the available crop. |
| Off | Restores the original video sizing. |

Dark scenes, embedded subtitles and protected streams can interfere with detection. Try Custom if the bars remain.

### Fullscreen shortcuts

| Keys | Action |
| --- | --- |
| Shift + U | Toggle Fjordwide |
| Shift + ← / → | Zoom out or in |
| Shift + ↑ / ↓ | Move the picture up or down |

## How it works

- `player.js` samples small frames locally in Auto mode, checks for matching dark bands and applies CSS scaling.
- `controls.js` and `controls.css` add the playbar button, tooltip and menu.
- `settings.js` shares preferences between the player and popup using Chrome local storage.

The extension runs on www.youtube.com. It sends no viewing data to a server and includes no analytics.

## Tests and contributions

Open `test.html` in Chrome with a wide viewport (for example, 1720 × 800). Scroll below the sample to see the results. The 29 checks use simulated video frames, fullscreen state and storage. Test changes on live YouTube too, including navigation and exiting fullscreen.

For bug reports, include the browser version, display resolution, selected mode and steps to reproduce. Remove private information from screenshots.

## License

[MIT](LICENSE). Fjordwide is an independent project unaffiliated with Google or YouTube.
