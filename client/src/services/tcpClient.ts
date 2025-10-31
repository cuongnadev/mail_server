import type { MailReceiver } from "../types";

export async function connectToServer(ip: string, port?: number) {
    if (!window.tcp) throw new Error("TCP API not available. Are you running inside Electron?");
    try {
        await window.tcp.connectToServer(ip, port);
    } catch (err: unknown) {
        let msg = "Không thể kết nối!";
        if(err instanceof Error) {
            msg = err?.message?.replace(/^Error invoking remote method 'tcp:connect':\s*/i, '') || msg;
        }
        throw new Error(msg);
    }
}

export async function sendData<T = unknown>(
    action: string,
    payload: Record<string, unknown>
): Promise<T> {
    return window.tcp.sendData(action, payload);
}

export function getClient() {
    return window.tcp.getClient();
}

export function getServerIp() {
    return window.tcp.getServerIp();
}

export function closeConnection() {
    return window.tcp.closeConnection();
}

export function newMail(callback: (mail: MailReceiver) => void) {
    window.tcp.onNewMail(callback);
    return () => {
        window.tcp.removeNewMailListener?.();
    };
}
