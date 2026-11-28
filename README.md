# debrief.

An editorial, privacy-conscious dating diary prototype. This handoff is a static, installable PWA and can be deployed directly with GitHub Pages.

## Run locally

Because the app includes a service worker, serve the folder over HTTP instead of opening `index.html` directly.

```bash
python3 -m http.server 4174
```

Then open `http://localhost:4174`.

## Deploy to GitHub Pages

1. Create a new GitHub repository.
2. Upload everything in this folder to the repository root.
3. In **Settings → Pages**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` folder.

No build command is required. `index.html` is already the current prototype entry point.

## Product behavior included

- Home dashboard with upcoming and past dates
- People directory and detailed profiles
- Mandatory secret emoji for every person
- Discreet Mode that replaces names with secret emojis
- Add-person, schedule-date, and post-date recap flows
- Calendar and weekly availability
- Pre-date and recap notification preferences
- Photo fields, notes, heart ratings, and speech-to-text controls
- PWA manifest, icons, and offline service worker

## Important implementation note

The current data is prototype data stored in `app.js`; it does not persist after a hard refresh. A production build should move people, dates, settings, photos, and recaps into persistent storage and add authentication before storing sensitive information.

## Design system

- Display type: Playfair Display
- Interface type: DM Sans
- Primary palette: cream, blush, cherry pink, deep wine
- Voice: editorial, playful, warm, and discreet

