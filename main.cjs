const { app, BrowserWindow } = require('electron');
app.whenReady().then(() => {
  const win = new BrowserWindow({ show: false, width: 900, height: 900, webPreferences: { backgroundThrottling: false } });
  return win.loadFile('rows.html', { query: { hidden: process.argv.includes('--hidden-selected') ? '3' : '0' } });
});
