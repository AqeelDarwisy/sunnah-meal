const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

let mainWindow;
let plannerWin = null;
let favoritesWin = null;

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 760,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true
    }
  });
  mainWindow.loadFile("index.html");
  // mainWindow.webContents.openDevTools();
}

app.whenReady().then(createMainWindow);

ipcMain.handle("open-weekly", () => {
  if (plannerWin) {
    plannerWin.focus();
    return;
  }
  plannerWin = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true
    }
  });
  plannerWin.loadFile("weekly.html");
  plannerWin.on("closed", () => { plannerWin = null; });
});

ipcMain.handle("open-favorites", () => {
  if (favoritesWin) {
    favoritesWin.focus();
    return;
  }
  favoritesWin = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true
    }
  });
  favoritesWin.loadFile("favorites.html");
  favoritesWin.on("closed", () => { favoritesWin = null; });
});

app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
