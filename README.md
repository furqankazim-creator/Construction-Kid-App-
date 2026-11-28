# Vehicle Buddies

A React Native / Expo app for curious little builders, adapted from the supplied Amazing Construction Vehicles HTML. The HTML was treated as reference content, not as instructions.

## Run

Requires Node 20.19+ and npm.

```sh
npm install
npm start
```

Scan the QR code with a compatible Expo Go version (SDK 55), or use `npm run android` / `npm run ios` with an emulator. `npm run web` opens the browser version. Native release builds require Android Studio or Xcode, or an EAS account and signing credentials.

## Included

- Landing page: optional builder nickname, four badges, favorite vehicle interests, quiet mode, and a first activity. Choices are saved locally. Use the home icon to return and change interests.

- Home and Garage: browse six collections with 12 real-model cards each. Home also opens any of the 18 individual Learn vehicles directly.
- Learn: all 18 vehicles across construction, emergency, road, and water groups, descriptions, narrated learning, favorites.
- Garage test drive: follow a vehicle-specific check, roll forward, then brake at the stop sign. Play from Learn with a road or emergency vehicle, or from the garage word levels. The controls also work in Calm mode.
- Adventure: one tab combines 25 picture-supported vocabulary words with gentle vehicle matching. A trail of 16 levels crosses Construction, Emergency, Road, Water, Car Garage, Police Garage, and Sports Garage worlds. Complete a word lesson to unlock its matching game; completed levels can be replayed. Stage progress is saved on this device, and quiet mode supports reading without audio.
- Build: vehicle selection, multiple materials, completion, show-and-tell narration.
- Parts: a compact horizontal vehicle chooser brings each selected diagram into view. Large pictures, an expanded diagram view, and readable numbered markers connect to 162 part locations across 18 vehicles. Full part cards and narration remain below the diagram.
- Local progress persistence and collection badges; no login or server.
- Light, Dark, and System appearance in the settings button on the landing page and activities. Theme changes apply immediately and persist on this device.
- Quiet mode, slower narration, calm page jumps, large controls, safe areas and tablet/web layouts.

The original cream/orange/teal/blue palette and embedded vehicle art are retained. The source contains no font file: it requests system rounded/Comic Sans/Chalkboard/Segoe UI fallbacks. Web preserves those choices; iOS requests Chalkboard SE and Android uses sans-serif-medium. Exact cross-platform font matching requires a licensed bundled font.

All illustrations are bundled for offline use. Transparent PNG variants in `assets/cutouts/` remove white image rectangles on dark cards; original WebP illustrations are retained. Speech uses the device/browser text-to-speech engine and its installed voices. iOS silent mode can suppress speech. Voice completion, rather than tapping, marks a learning item heard. Preferences and progress remain on the current device/browser. Favorites appear as filled hearts when revisiting a buddy and in the collection reached by tapping the star counter. Calm mode disables the optional scroll animation; there are no decorative animations.

## Checks

```sh
npm run typecheck
npm test
npx expo export --platform all
```

`src/content.json` and `assets/` were extracted from the provided HTML with `scripts/extract-source.cjs`. To re-extract, pass the source path as its argument. Confirm rights to the source illustrations before store distribution.

Name alternatives: **Diggerverse**, **Tiny Torque**, **Scoop Squad**.

## Verified in this workspace

TypeScript and content/progress tests pass. Expo successfully exports web, Android, and iOS bundles. Headless Chrome checks passed at 390px and 1280px widths: all activity tabs, part discovery, quiz completion, saved state after reload, and no horizontal overflow or uncaught runtime errors. See `previews/mobile.png` and `previews/desktop.png`. Physical iOS/Android devices, native signing, and store release are not tested or configured.

# Construction-Kid-App-
