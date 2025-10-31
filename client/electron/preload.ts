import { contextBridge, ipcRenderer, type IpcRendererEvent } from "electron";
console.log("✅ Preload loaded!");

let mailHandler: ((event: IpcRendererEvent, data: unknown) => void) | null = null;
contextBridge.exposeInMainWorld("tcp", {
    connectToServer: (ip: string, port: number = 4000) => {
        return ipcRenderer.invoke("tcp:connect", ip, port);
    },
    sendData: (action: string, payload: Record<string, unknown>) => {
        return ipcRenderer.invoke("tcp:sendData", action, payload);
    },
    getClient: () => {
        return ipcRenderer.invoke("tcp:getClient");
    },
    getServerIp: () => {
        return ipcRenderer.invoke("tcp:getServerIp");
    },
    closeConnection: () => {
        return ipcRenderer.invoke("tcp:closeConnection");
    },

    onNewMail: (callback: (mail: unknown) => void) => {
        mailHandler = (_e: IpcRendererEvent, data: unknown) => callback(data);
        ipcRenderer.on("tcp:newMail", mailHandler);
    },

    removeNewMailListener: () => {
        if (mailHandler) {
            ipcRenderer.removeListener("tcp:newMail", mailHandler);
            mailHandler = null;
        }
    },
});