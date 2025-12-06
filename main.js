// F:\cheating-daddy\main.js  (debug version)
const { app, BrowserWindow } = require('electron');
const path = require('path');

const isDev = process.env.ELECTRON_DEV === "1" || process.env.NODE_ENV === "development";

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    show: false,
    webPreferences: {
      contextIsolation: true,
    },
  });

  const showAndFocus = () => {
    try {
      win.show();
      win.focus();
    } catch (e) {
      console.warn('showAndFocus error:', e);
    }
  };

  // DevTools and event listeners (helpful for debugging)
  win.webContents.on('did-finish-load', () => {
    console.log('[main] did-finish-load:', win.webContents.getURL());
  });

  win.webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL) => {
    console.error('[main] did-fail-load:', { errorCode, errorDescription, validatedURL });
  });

  win.webContents.on('crashed', () => {
    console.error('[main] renderer process crashed');
  });

  win.on('unresponsive', () => {
    console.warn('[main] window unresponsive');
  });

  if (isDev) {
    const devUrl = 'http://localhost:5173';
    console.log('[main] starting in DEV mode, loading', devUrl);
    win.loadURL(devUrl).catch(err => console.error('[main] loadURL error:', err));
    win.once('ready-to-show', () => {
      showAndFocus();
      win.webContents.openDevTools({ mode: 'right' });
    });
    setTimeout(showAndFocus, 2000);
  } else {
    const indexHtml = path.join(__dirname, 'frontend', 'dist', 'index.html');
    console.log('[main] starting in PROD mode, loading', indexHtml);
    win.loadFile(indexHtml)
      .then(() => {
        console.log('[main] loadFile promise resolved');
      })
      .catch(err => {
        console.error('[main] loadFile error:', err);
      });

    // open DevTools so you can see console errors in production too
    win.once('ready-to-show', () => {
      showAndFocus();
      win.webContents.openDevTools({ mode: 'right' });
    });
    setTimeout(showAndFocus, 2000);
  }

  return win;
}

app.whenReady()
  .then(() => {
    console.log('[main] app ready');
    createWindow();
  })
  .catch(err => console.error('[main] app.whenReady error:', err));

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
