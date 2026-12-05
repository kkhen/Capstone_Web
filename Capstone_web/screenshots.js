// Add Android captures in display order. Each appears in the preview gallery and its guide section.
// Each entry supplies section, src, alt and caption, plus optional pixel width and height.
// Section slots: getting-started, search, map, scan, navigation and privacy.
// Example src: assets/screenshots/room-search.png
window.manualScreenshots = [
  {
    section: "getting-started",
    src: "assets/screenshots/main-navigation.jpg",
    width: 922,
    height: 2048,
    alt: "Campus Navigation screen with the second-floor minimap, a room dropdown, and a text field.",
    caption: "The main screen lets you choose a room from a list or enter its name or number.",
  },
  {
    section: "search",
    src: "assets/screenshots/room-dropdown.jpg",
    width: 576,
    height: 1280,
    alt: "Open room dropdown listing second-floor restrooms and the elevator.",
    caption: "Browse available destinations from the room dropdown.",
  },
  {
    section: "search",
    src: "assets/screenshots/room-222-dialog.jpg",
    width: 922,
    height: 2048,
    alt: "Room 222 dialog showing Second Floor, View map, and Start AR navigation.",
    caption: "The destination dialog confirms the floor and lets you open the map or start AR navigation.",
  },
  {
    section: "map",
    src: "assets/screenshots/expanded-floor-map.jpg",
    width: 576,
    height: 1280,
    alt: "Expanded second-floor map with a gold route, a destination marker, zoom buttons, and Center me.",
    caption: "The expanded map shows the route to Room 202 and the map controls during AR navigation.",
  },
  {
    section: "scan",
    src: "assets/screenshots/floor-marker-scan-guide.jpg",
    width: 922,
    height: 2048,
    alt: "Camera view with yellow scan brackets and a prompt to scan the second-floor QR for Room 222.",
    caption: "The scan guide prompts for the second-floor marker after Room 222 is selected.",
  },
  {
    section: "scan",
    src: "assets/screenshots/printed-marker-test.jpg",
    width: 540,
    height: 960,
    alt: "A tester holds the Android app beside a printed PLMUN QR marker on a stand.",
    caption: "The team tests the app against a printed floor marker.",
  },
  {
    section: "navigation",
    src: "assets/screenshots/active-ar-route.jpg",
    width: 922,
    height: 2048,
    alt: "Active camera view for Room 222 with a red route line and the compact second-floor minimap.",
    caption: "The app displays a red route line in the camera view and keeps the minimap visible during the test.",
  },
  {
    section: "navigation",
    src: "assets/screenshots/ar-route-in-the-hallway.jpg",
    width: 540,
    height: 960,
    alt: "A tester holds a phone showing a red AR route toward the door to Room 221.",
    caption: "The Android app guides a tester toward Room 221 in a recorded hallway test.",
  },
];
