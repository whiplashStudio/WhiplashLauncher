# Whiplash Launcher

A clean desktop home for your games, built by Whiplash Studios.

## Features
- Add games and applications from your computer.
- Launch them from one library.
- Remember your library and preferences locally.
- Remove entries without deleting the original game files.
- Keyboard-friendly interface and a responsive dark UI.

## Install
Download the installer for your operating system from the [GitHub Releases](https://github.com/whiplashStudio/WhiplashLauncher/releases) page.

### Windows
Run the `.exe` installer and open **Whiplash Launcher** from the Start menu or desktop shortcut.

### macOS / Linux
Download the matching release asset. On macOS, open the DMG and move the app to Applications. On Linux, make the AppImage executable and run it.

## Development
Requirements: Node.js 22+ and npm.

```bash
npm install
npm start
```

Run syntax checks:
```bash
npm run check
```

Build locally:
```bash
npm run dist
```

## Privacy
Your game library and settings are stored locally in Electron's application data directory. The launcher does not upload your library or scan your computer. It only accesses files you explicitly select.

## Security
The renderer has Node integration disabled and uses an isolated preload bridge. Game paths are selected through native file dialogs. Launching a game starts the executable you selected; it does not modify or patch game files.

## License
MIT. See [LICENSE](LICENSE).
