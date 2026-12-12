const { app, BrowserWindow, ipcMain, dialog } = require("electron");
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

let win;
const storeFile = () => path.join(app.getPath("userData"), "library.json");
function readStore() {
  try {
    const data = JSON.parse(fs.readFileSync(storeFile(), "utf8"));
    return { games: Array.isArray(data.games) ? data.games : [] };
  } catch { return { games: [] }; }
}
function saveStore(data) {
  fs.mkdirSync(path.dirname(storeFile()), { recursive: true });
  const temp = storeFile() + ".tmp";
  fs.writeFileSync(temp, JSON.stringify(data, null, 2), { mode: 0o600 });
  fs.renameSync(temp, storeFile());
}
function createWindow() {
  win = new BrowserWindow({ width: 1240, height: 820, minWidth: 820, minHeight: 600,
    backgroundColor: "#0b0d12", title: "Whiplash Launcher", autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false, sandbox: true } });
  win.loadFile(path.join(__dirname, "index.html"));
}
app.whenReady().then(() => {
  ipcMain.handle("state:get", () => readStore());
  ipcMain.handle("game:add", async () => {
    const result = await dialog.showOpenDialog(win, { title: "Choose a game or application", properties: ["openFile"],
      filters: [{ name: "Applications", extensions: process.platform === "win32" ? ["exe", "com"] : process.platform === "darwin" ? ["app"] : ["AppImage", "sh", ""] }, { name: "All files", extensions: ["*"] }] });
    if (result.canceled || !result.filePaths[0]) return { canceled: true };
    const file = result.filePaths[0];
    const stat = fs.statSync(file);
    if (!stat.isFile() && !stat.isDirectory()) return { error: "Choose an application file." };
    const data = readStore();
    const duplicate = data.games.find(g => g.path === file);
    if (duplicate) return { game: duplicate, duplicate: true };
    const game = { id: crypto.randomUUID(), name: path.basename(file).replace(/\.[^.]+$/, ""), path: file, addedAt: new Date().toISOString(), lastPlayed: null };
    data.games.push(game); saveStore(data); return { game };
  });
  ipcMain.handle("game:launch", async (_event, id) => {
    const data = readStore(), game = data.games.find(g => g.id === id);
    if (!game) return { ok: false, error: "Game not found." };
    try {
      await fs.promises.access(game.path, fs.constants.F_OK);
      const isDir = fs.statSync(game.path).isDirectory();
      const launchPath = process.platform === "darwin" && isDir ? "open" : game.path;
      const launchArgs = process.platform === "darwin" && isDir ? ["-a", game.path] : [];
      const child = spawn(launchPath, launchArgs, { cwd: isDir ? path.dirname(game.path) : path.dirname(game.path), detached: true, stdio: "ignore", shell: false });
      child.unref(); game.lastPlayed = new Date().toISOString(); saveStore(data); return { ok: true };
    } catch (e) { return { ok: false, error: e.code === "ENOENT" ? "This file no longer exists. Remove it and add it again." : e.message }; }
  });
  ipcMain.handle("game:remove", (_event, id) => { const d=readStore(); d.games=d.games.filter(g=>g.id!==id); saveStore(d); return {ok:true}; });
  createWindow();
  app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
