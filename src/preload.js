const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("whiplash", {
  getState: () => ipcRenderer.invoke("state:get"),
  addGame: () => ipcRenderer.invoke("game:add"),
  launchGame: id => ipcRenderer.invoke("game:launch", id),
  removeGame: id => ipcRenderer.invoke("game:remove", id)
});
