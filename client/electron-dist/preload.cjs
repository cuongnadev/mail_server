"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
console.log("✅ Preload loaded!");
let mailHandler = null;
electron_1.contextBridge.exposeInMainWorld("tcp", {
    connectToServer: (ip, port = 4000) => {
        return electron_1.ipcRenderer.invoke("tcp:connect", ip, port);
    },
    sendData: (action, payload) => {
        return electron_1.ipcRenderer.invoke("tcp:sendData", action, payload);
    },
    getClient: () => {
        return electron_1.ipcRenderer.invoke("tcp:getClient");
    },
    getServerIp: () => {
        return electron_1.ipcRenderer.invoke("tcp:getServerIp");
    },
    closeConnection: () => {
        return electron_1.ipcRenderer.invoke("tcp:closeConnection");
    },
    onNewMail: (callback) => {
        mailHandler = (_e, data) => callback(data);
        electron_1.ipcRenderer.on("tcp:newMail", mailHandler);
    },
    removeNewMailListener: () => {
        if (mailHandler) {
            electron_1.ipcRenderer.removeListener("tcp:newMail", mailHandler);
            mailHandler = null;
        }
    },
});
