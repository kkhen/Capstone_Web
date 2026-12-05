# PLMUN AR Navigation documentation

The site uses static HTML, CSS, and JavaScript. It runs without a package install or build step.

From `Capstone_web`, start a local server with Python 3.

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Open [the manual](http://127.0.0.1:8000/) or [the Android download page](http://127.0.0.1:8000/download.html). Press `Ctrl+C` in the terminal to stop the server. Vercel serves `Capstone_web` as the site root and exposes the download page at `/download` through clean URLs.

## Update the manual

- Edit the articles in `index.html` and `download.html`. Keep existing heading IDs to preserve shared links. Search indexes both articles. Press `/` or `Ctrl+K` to open it, then use the arrow keys and `Enter` to choose a result.
- When the final APK is confirmed, update the release status on both pages. Add the download link, version, release date, file size, and checksum.
- Add verified app captures to `assets/screenshots/` and register them in order in `screenshots.js`. Each image appears in the Android preview and beside the corresponding guide. The second-floor plan is an illustration.
- The supplied PLMUN-CITCS logo is in `assets/PLMUN-CITCS.png`. The locally served Inter font and its license are in `assets/fonts/`.

## Android captures

The gallery includes supplied Android screenshots and stills extracted from the team’s test recordings. The captions describe the screen or activity shown in each capture.

Use original portrait screenshots or a recording from the Android build intended for the website. Capture one route from start to finish.

1. Home screen, room search with results, and the selected-room dialog.
2. Expanded map with the destination and map controls visible.
3. Scan guide framing the installed QR marker.
4. Active AR route with the route line and minimap visible.
5. Privacy & Safety with **Map only** visible, if available.


