# AllDebrid RS Extension

Browser extension (Vivaldi/Chrome) that sends links to a local AllDebrid RS
server, by default http://127.0.0.1:8091.

Right-click a link (or the page) and pick **allDebrid-RS**:

- Send to wait list: adds the link to the pasted-links list.
- Send and download: adds it and starts the download.
- Send and download (force): same, overwriting an existing file.

The toolbar button sends the current page.

The options page lets you change the server URL. It is stored in the
extension storage and used for every request.

## Install

Open `vivaldi://extensions` (or `chrome://extensions`), enable developer
mode and use "Load unpacked" on this folder. The folder is referenced, not
copied, so keep it in place.