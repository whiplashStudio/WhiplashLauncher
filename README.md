# Whiplash Launcher

A desktop launcher from Whiplash Studios. It is part of the wider Whiplash software ecosystem. **Whiplash** is the public website; **WhiplashNet** is the shared online platform intended to connect player identities, profiles, game libraries, trophies and other game data across Whiplash games and apps.

## Features
- Add games and applications using the native file picker.
- Launch selected entries and remember last-played dates.
- Search your library and remove entries without deleting original files.
- Current release stores the launcher's library locally; it does not yet sign in to or sync with WhiplashNet.
- No telemetry.
- Electron renderer isolation and a restricted preload API.

## Install
Download the Windows installer, Windows portable build, macOS DMG/ZIP, or Linux AppImage/DEB from [GitHub Releases](https://github.com/whiplashStudio/WhiplashLauncher/releases).

## Development
Requires Node.js 22+.
```sh
npm install
npm start
npm run check
npm run dist
```

Tag a release with `v1.0.0` to trigger GitHub Actions builds for Windows, macOS, and Linux and publish the generated installers.

## Privacy
Your library is stored in Electron's local application data directory. The launcher does not upload or scan your files. It only adds paths you choose.

## License
MIT.
