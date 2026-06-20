const { contextBridge, ipcRenderer } = require('electron');
// API exposée au renderer via le preload
contextBridge.exposeInMainWorld('api', {


    updateTitle: (title) => ipcRenderer.send('mini-update-title', title),


    // réception depuis main
    onMiniPlayPause: (cb) =>
        ipcRenderer.on('mini-play-pause', cb),

    onMiniNext: (cb) =>
        ipcRenderer.on('mini-next', cb),

    onMiniPrev: (cb) =>
        ipcRenderer.on('mini-prev', cb),

    onMiniTitle: (callback) =>
        ipcRenderer.on('mini-title', (e, title) => callback(title))
});