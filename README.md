# Atholton Chaperones

A mobile-friendly web app for managing Pathfinder trip rosters and helping chaperones keep track of their groups. Staff can create or load a trip roster, record Pathfinder status changes, and share trip updates with other signed-in staff.

> This app supports trip coordination; it is not a replacement for emergency services or established safeguarding procedures.

## Features

- Staff sign-in with Firebase Authentication.
- Create trips and enter rosters manually or import a spreadsheet.
- Assign Pathfinders to chaperones and record check-ins, transfers, and unknown-location status.
- Share trip state and activity history through Firebase Realtime Database.
- Director-only chaperone account creation and Sterling Volunteers completion tracking.
- Mobile-friendly layout, dark mode, and limited offline/low-signal handling.

## Technology

This repository contains a single-page frontend in `index.html` and its app icons. It has no build step. The page loads React, Tailwind CSS, Lucide icons, SheetJS, and Firebase modules from CDNs.

## Run locally

Serve the repository over HTTP rather than opening `index.html` directly. For example, with Python installed:

```powershell
py -m http.server 8000
```

Then open <http://localhost:8000> in a browser. Sign-in and cloud features require a working Firebase project and an authorized staff account.

## Firebase configuration

The Firebase web-app configuration is currently defined in the JavaScript in `index.html`. Before using a fork or another Firebase project:

1. Create or select the intended Firebase project and register a web app.
2. Enable the sign-in provider used by the app (email and password).
3. Configure Realtime Database and secure its rules so only authorized staff can access trip data.
4. Update the Firebase web-app configuration in `index.html` to match that project.
5. Add the deployed site’s domain to Firebase Authentication’s authorized domains.

Firebase web configuration values identify the project; they are not server-side credentials. Never commit service-account keys, private credentials, passwords, or user tokens. Because this app can contain information about children and their locations, use test data during development and carefully review database rules and account access before using real trip data.

## Chaperone account management

The Director Home includes a chaperone directory for creating individual Firebase Authentication accounts, recording Sterling Volunteers completion dates, and updating dates when staff renew. Names are highlighted red when the recorded completion date is more than three years old. Passwords are sent to Firebase Authentication and are not stored in the Realtime Database.

Account creation and directory access use the `listChaperones`, `createChaperoneAccount`, and `updateChaperoneSterlingDate` callable Cloud Functions in the companion Functions project. Deploy those functions before using this page. The callable functions authorize the director by email; when using a different Firebase project, update the director email in both the web app and Functions code. Keep access to the Functions deployment and director account limited to trusted administrators.

## Hosting

The frontend is static and can be hosted from the repository root. To use GitHub Pages, select the `main` branch and `/ (root)` as the publishing source in the repository’s **Settings → Pages**. Use the resulting HTTPS URL and authorize its domain in Firebase Authentication. Confirm the repository’s visibility and hosting settings are appropriate before publishing.

## Push-notification note

When a signed-in user marks a Pathfinder as having an unknown location, the web app writes an alert to Firebase Realtime Database at `/alerts/{alertId}`. The Firebase Cloud Function must be deployed and configured to trigger on that path, and the Android app must have a valid registered push token. Firebase Realtime Database rules must permit authorized staff to create alert records.

The web app supports browser push notifications through Firebase Web Messaging. A user must sign in and tap **Enable alerts** on each browser/device to grant permission and register its push token. On iPhone and iPad, the site must be added to the Home Screen and opened from its icon; Web Push requires iOS/iPadOS 16.4 or newer and HTTPS.

When the web app is open, foreground pushes are also shown as system notifications. Sound and vibration behavior is controlled by the operating system and is not guaranteed by the web app.

The Cloud Function sends notifications to registered Android and web tokens, so testing can notify every registered device. Use test data and coordinate tests with the people carrying those devices. The app's confirmation means the alert was saved to Firebase; it does not confirm delivery to every device.

## Basic test checklist

- Sign in with a test staff account.
- Create a test trip or import a test roster.
- Check that a status change appears in another signed-in browser.
- Confirm activity history and offline/low-signal behavior with test data.
- Verify Firebase Authentication domains and database rules for the deployed site.
