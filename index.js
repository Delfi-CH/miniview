const { app, BrowserWindow } = require("electron");

const DEFAULT_URL = "http://localhost:29223";
const DEFAULT_WIDTH = 1200;
const DEFAULT_HEIGHT = 800;

const args = process.argv.slice(2);

const TARGET_URL = args[0] || DEFAULT_URL;
const WIDTH = parseInt(args[1], 10) || DEFAULT_WIDTH;
const HEIGHT = parseInt(args[2], 10) || DEFAULT_HEIGHT;

function createWindow() {
  const win = new BrowserWindow({
    width: WIDTH,
    height: HEIGHT,
    frame: false
  });

  win.loadURL(TARGET_URL);
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});