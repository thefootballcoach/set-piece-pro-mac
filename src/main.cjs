const path = require('node:path');
const { app, BrowserWindow, shell } = require('electron');
const { APP_URL, isTrustedAppUrl, isIdentityProviderUrl, shouldOpenExternally } = require('./navigation.cjs');

const applicationUrl = process.env.SET_PIECE_APP_URL || APP_URL;
let mainWindow;

function openExternal(value) {
  if (shouldOpenExternally(value)) void shell.openExternal(value).catch(() => undefined);
}

function handleNavigation(event, value) {
  if (isTrustedAppUrl(value) || isIdentityProviderUrl(value)) return;
  event.preventDefault();
  openExternal(value);
}

function createWindow() {
  mainWindow = new BrowserWindow({
    title: 'Set Piece Pro',
    width: 1440,
    height: 960,
    minWidth: 900,
    minHeight: 640,
    backgroundColor: '#0B302B',
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false,
      partition: 'persist:set-piece-pro',
    },
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (isTrustedAppUrl(url) || isIdentityProviderUrl(url)) {
      void mainWindow?.loadURL(url);
    } else {
      openExternal(url);
    }
    return { action: 'deny' };
  });
  mainWindow.webContents.on('will-navigate', handleNavigation);
  mainWindow.webContents.on('will-redirect', handleNavigation);
  mainWindow.once('ready-to-show', () => mainWindow?.show());
  mainWindow.on('closed', () => { mainWindow = undefined; });

  void mainWindow.loadURL(applicationUrl).catch(() => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    void mainWindow.loadFile(path.join(__dirname, 'offline.html'));
  });
}

app.whenReady().then(() => {
  app.setName('Set Piece Pro');
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
