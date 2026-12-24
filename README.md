# FORGE — Fitness RPG

FORGE is a mobile-first fitness RPG with a black/graphite interface, flame-orange actions, custom workout building, movement guides, set-by-set rep/load tracking, XP ranks, achievements, weekly quests and a cartoon fox companion named Ember.

## What is included
- **145 built-in movements** for home, gym and mixed training, searchable by movement, muscle group, equipment and favourites.
- **Custom routine studio**: choose movements, set count, per-set targets and rest intervals.
- **Live sessions** with actual reps/time and optional load in kg per set, a rest timer and saved workout history.
- **Progression**: earned XP, player tiers and emblems, achievements, weekly activity and a daily companion check-in.
- **Community movement catalog** using the public wger API; images and attribution are shown when supplied. The built-in catalog remains available offline.
- **Local backups** for routines and progress. In this version, data is stored on this device and is not synced to an account or online leaderboard.

## Preview / web development
Node.js 24+ is recommended for this build. Run:

```sh
npm install
npm run dev
```

## Download an Android APK from GitHub
The workflow at `.github/workflows/android-apk.yml` builds the web app, wraps it using Capacitor, runs the Android Gradle build, and attaches an APK artifact.

1. Open the repository's **Actions** tab and choose **Build FORGE Android APK**.
2. Open the latest successful run, go to **Artifacts**, and download `forge-android-debug-apk`.
3. Extract the downloaded ZIP and install `app-debug.apk` on your Android device. Android may ask for permission to install apps from the file manager/browser.
4. For a convenient Release download, push a version tag such as `v0.1.0`; the workflow attaches the APK to that GitHub Release.

This produces a debug-signed APK for personal testing. It does not publish to an app store. The workflow must complete successfully before an APK artifact is available.

## External data and limitations
The public exercise service is [wger](https://wger.de/). Availability depends on its service and internet access; the app falls back to the built-in catalog if the network is unavailable. Routines, progress, favourites and companion state are stored locally. There is not yet a real multi-user leaderboard or cloud sync, so rank reflects activity logged on that device.


## GitHub Actions APK workflow template

The full workflow YAML is committed as `ANDROID_APK_WORKFLOW.yml` at the repository root as a permission-safe staging file. GitHub only activates Actions workflows from `.github/workflows/`. The connected GitHub integration currently rejects writes to that protected workflow directory, so this template is **not active yet** and no APK artifact is available from it. Once the GitHub connection grants workflow-file write permission, move/copy the template to `.github/workflows/android-apk.yml`; pushes to `main` will then build the APK artifact.
