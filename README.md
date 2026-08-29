# Custom Filename for TTSMP3 (Browser Extension)

A small Manifest V3 browser extension that enhances **[TTSMP3](https://ttsmp3.com/)** by adding a text field where you can choose the **MP3 filename** before downloading.

## What it does

* Adds an **“Audio File Name”** input just below the main text area on TTSMP3
* When you download, the extension uses your custom name (adds `.mp3` automatically if missing)

## Optional: Batch Mode (XLSX/CSV)

This project also includes a simple batch UI:

* Click **“🔁 Toggle Batch Mode”**
* Upload an `.xlsx` or `.csv`
* Click **“📥 Start Batch Download”**

### Batch file format

Use **two columns** in the first sheet:

1. `filename`
2. `text`

Example:

| filename    | text                              |
| ----------- | --------------------------------- |
| hello_1     | Hello world                       |
| hello_2.mp3 | This one already has an extension |

## Screenshots

### Custom Filename

![Custom Filename](screenshots/ttsmp3-filename.png)

### Batch Mode

![Batch Mode](screenshots/ttsmp3-batchDownload.png)

## Install (Load Unpacked)

Works in Chromium-based browsers like **Chrome** / **Edge** / **Brave**.

1. Clone or download this repository
2. Open your extensions page:

   * Chrome: `chrome://extensions/`
   * Edge: `edge://extensions/`
3. Enable **Developer mode**
4. Click **Load unpacked**
5. Select the folder `CustomFilenameTTSMP3`

## Usage

1. Go to **[TTSMP3](https://ttsmp3.com/)**
2. Enter the text you want to convert
3. Type your desired filename in **Audio File Name**
4. Use the site’s download button

## How it works (high level)

* `content.js` injects `xlsx.full.min.js` and `inject.js` into the page context.
* `inject.js`:

  * creates the custom filename input
  * optionally shows a batch uploader
  * patches the page’s `saveAs(blob, defaultName)` call to use your custom filename

## Permissions

* `https://ttsmp3.com/*` host permission: run only on the TTSMP3 site
* `activeTab`, `scripting`: required for extension script behavior

## Notes / Limitations

* This extension depends on the current TTSMP3 page structure (e.g. element IDs like `voicetext` and `downloadenbutton`). If the site changes, the extension may need updates.
* Not affiliated with or endorsed by TTSMP3.

## Project files

* `manifest.json` — extension manifest (MV3)
* `content.js` — content script that injects scripts
* `inject.js` — DOM UI + filename override + batch mode
* `xlsx.full.min.js` — SheetJS build used for reading XLSX/CSV in batch mode
