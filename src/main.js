// The app's entry point. Crash and error reporting starts first, so nothing is missed (OBS-002).
const { app, BrowserWindow, Menu } = require('electron');
const Sentry = require('@sentry/electron/main');
const { autoUpdater } = require('electron-updater');
const { releaseName } = require('./version');

if (process.env.SENTRY_DSN) Sentry.init({ dsn: process.env.SENTRY_DSN, release: releaseName(app.getVersion(), process.env.GIT_COMMIT) });

function createWindow() {
  const win = new BrowserWindow({ width: 1024, height: 720, webPreferences: { contextIsolation: true, sandbox: true } });
  win.loadFile('src/index.html');
  // A test crash for testers, so a release can be checked end to end (Sprint 0 observability task).
  Menu.setApplicationMenu(Menu.buildFromTemplate([{ label: 'Debug', submenu: [{ label: 'Send a test crash', click: () => { throw new Error('Test crash from the Debug menu'); } }] }]));
}

app.whenReady().then(() => {
  createWindow();
  // DSK-002: the updater checks the signature of what it downloads before installing it.
  autoUpdater.checkForUpdatesAndNotify().catch((e) => Sentry.captureException(e));
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
