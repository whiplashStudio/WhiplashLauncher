# Whiplash Launcher

A desktop game library from Whiplash Studios. Add applications from your computer, keep them in one local library, and launch them with one click.

## Features
- Add games and applications using the native file picker.
- Launch selected entries and remember last-played dates.
- Search your library and remove entries without deleting original files.
- Local-only library storage; no account or telemetry.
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
