import type { MailReceiver } from "./types";

export {};

declare global {
    interface Window {
        tcp: {
            connectToServer: (ip: string, port?: number) => Promise<void>;
            sendData: <T = unknown>(
                action: string,
                payload: Record<string, unknown>
            ) => Promise<T>;
            getClient: () => boolean | null;
            getServerIp: () => string;
            closeConnection: () => void;
            onNewMail: (callback: (mail: MailReceiver) => void) => void;
            removeNewMailListener: () => void;
        };
    }
}
