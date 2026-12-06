# PLMUN AR Indoor Navigation

The companion website for a Unity Android capstone that helps students, staff, and visitors find selected rooms in the PLMUN main building using floor maps and marker-based augmented reality (AR).

[Read the documentation](https://plmun-ar-capstone.vercel.app/) · [View real Android captures](https://plmun-ar-capstone.vercel.app/#android-preview) · [Download and install](https://plmun-ar-capstone.vercel.app/download)

## About the capstone

**Study title**

Development of a Marker-Based Augmented Reality Mobile Application for Indoor Navigation and Route Guidance with Image Tracking and AR Foundation

**Team**

Khen John Vince C. Lamela, John Wilbert B. Basilan, and Alexis A. Carlos

**BSIT 4T** · College of Information Technology and Computer Studies · Pamantasan ng Lungsod ng Muntinlupa

## What the site covers

- Choose a destination, preview its floor map, scan an installed marker, and follow an AR route.
- Browse screenshots and stills from the team’s Android tests, including the room dialog, expanded map, scan guide, and live route.
- Read about camera access, safety, troubleshooting, and the system design.

The final Android APK is pending. Device requirements and installation guidance are available on the [download page](https://plmun-ar-capstone.vercel.app/download).

## Run locally

The site uses static HTML, CSS, and JavaScript. Run the following from the repository root with Python 3 installed.

~~~sh
cd Capstone_web
python -m http.server 8000 --bind 127.0.0.1
~~~

Open the [manual](http://127.0.0.1:8000/) or the [Android download page](http://127.0.0.1:8000/download.html). Use `python3` if your system exposes Python 3 under that name.

## Project files

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Homepage and user manual |
| [download.html](download.html) | Android release status, requirements, and installation |
| [styles.css](styles.css) | Responsive layout and theme |
| [manual.js](manual.js) | Search, navigation, section links, and image viewer |
| [screenshots.js](screenshots.js) | Captures displayed in the preview gallery and guide |

Keep existing heading IDs when editing the guide so shared links still work. Add verified app captures to [`assets/screenshots/`](assets/screenshots/) and register them in [`screenshots.js`](screenshots.js).

The locally hosted Inter font is distributed with its [SIL Open Font License](assets/fonts/OFL-Inter.txt).

## Deployment

Set the Vercel **Root Directory** to `Capstone_web` and the **Framework Preset** to **Other**. Enable the **Build Command** override and leave its value empty. Keep the default output directory. [Vercel static site settings](https://vercel.com/docs/builds/configure-a-build#skip-build-step)

The [Vercel configuration](vercel.json) enables clean URLs, so the deployed download page is available at `/download`.


