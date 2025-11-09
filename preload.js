const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  openWeekly: () => ipcRenderer.invoke("open-weekly"),
  openFavorites: () => ipcRenderer.invoke("open-favorites")
});
