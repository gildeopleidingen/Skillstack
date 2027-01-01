# CodeFolio Racing — Roadmap prototype

This project recreates the planned C++ Racing Roadmap using the existing CodeFolio-style sidebar and header. It focuses on the Roadmap page only; the other sidebar items are shown for context and intentionally do not navigate to other pages.

## Run locally in VS Code

1. Extract the ZIP file to a folder.
2. Open the `CodeFolio-Racing` folder in VS Code.
3. Open `index.html`.
4. If needed, install the **Live Server** extension.
5. Right-click `index.html` and choose **Open with Live Server**.

The page will open at a local URL, usually `http://127.0.0.1:5500`.

## Included interactions

- The C++ Roadmap item is the active sidebar destination.
- NodeJS Roadmap appears like a normal menu item, without a lock icon, but is intentionally inactive.
- Other navigation destinations and Logout are visible but inactive because this prototype contains only the Roadmap page.
- Topic checkpoints open a detail dialog with example exercises.
- Demo exercises can be marked complete; progress is saved locally in the browser. This build uses a fresh progress key so the earlier test run is reset and the car starts at the Conditions checkpoint again.
- After the student marks every exercise in the active topic complete, the red car smoothly follows the SVG road to the next checkpoint, rotates to follow the road's curves, and stops just beyond the checkpoint marker. The next topic becomes unlocked.
- The car remains still while the student is working; there is no continuous or idle driving animation.
- The car's position is restored from local demo progress after a refresh.
- Locked checkpoints explain what needs to be completed first and use clear SVG padlock icons.
- Start, Knowledge Check and Finish have demo interactions.
- The sidebar becomes a mobile menu on small screens.

## Notes

This is a front-end prototype for design review. It does not connect to CodeFolio's real account, server, database, or course content. Exercise completion is a local demo feature only. No login credentials are included or needed.
