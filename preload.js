const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
    closeApp: () => ipcRenderer.send("close-app")
});

contextBridge.exposeInMainWorld("electron", {
    minimApp: () => ipcRenderer.send("minimApp")
});