import { app, BrowserWindow, ipcMain } from "electron";
import path from "path";
import { fileURLToPath } from "url";
import net from "net";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let win: BrowserWindow | null = null;
let client: net.Socket | null = null;
let serverIp = "";

function createWindow() {
    win = new BrowserWindow({
        width: 1200,
        height: 700,
        webPreferences: {
            preload: path.join(__dirname, "preload.cjs"),
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: true,
        },
    });
    // win.webContents.openDevTools({ mode: "detach" });

    if (!app.isPackaged) {
        win.loadURL("http://localhost:5173");
    } else {
        win.loadFile(path.join(__dirname, "../dist/index.html"));
    }

    win.on("closed", () => {
        win = null;
        if (process.platform !== "darwin") {
            app.quit();
        }
    });
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
        app.quit();
    }
});

ipcMain.handle("tcp:connect", async (_event, ip: string, port: number = 4000) => {
    return new Promise<void>((resolve, reject) => {
        if (client && !client.destroyed) {
            return resolve();
        }

        client = new net.Socket();

        client.setTimeout(3000);

        client.connect(port, ip, () => {
            serverIp = ip;
            client!.setTimeout(0);
            resolve();
        });

        client.on("error", (err: NodeJS.ErrnoException) => {
            let message = "";

            switch (err.code) {
                case "ECONNREFUSED":
                    message = "🚫 Máy chủ từ chối kết nối. Hãy kiểm tra xem server có đang chạy không.";
                    break;
                case "ETIMEDOUT":
                    message = "⏱ Kết nối quá thời gian chờ. Kiểm tra lại IP hoặc mạng LAN.";
                    break;
                case "ENETUNREACH":
                    message = "🌐 Mạng không khả dụng. Thiết bị không cùng mạng LAN hoặc mất kết nối Internet.";
                    break;
                case "EHOSTUNREACH":
                    message = "❌ Không thể truy cập máy chủ. Kiểm tra lại IP.";
                    break;
                case "EADDRNOTAVAIL":
                    message = "⚠️ Địa chỉ IP không hợp lệ hoặc không tồn tại trong mạng.";
                    break;
                default:
                    message = `⚠️ Lỗi không xác định: ${err.message || err}`;
            }

            console.error("TCP Connect Error:", err);
            client?.destroy();
            reject(new Error(message));
        });

        client.on("data", (data) => {
            const msg = data.toString().trim();
            console.log("📨 TCP Received:", msg);

            try {
                const parsed = JSON.parse(msg);
                if (parsed.type === "newMail") {
                    if (win) win.webContents.send("tcp:newMail", parsed.data);
                }
            } catch {
                console.warn("⚠ Invalid JSON:", msg);
            }
        });

        client.on("timeout", () => {
            client?.destroy();
            reject(new Error("⏱ Quá thời gian chờ kết nối – không thể tìm thấy máy chủ."));
        });
    });
});

ipcMain.handle("tcp:sendData", async (_event, action: string, payload: Record<string, unknown>) => {
    if (!client) throw new Error("Client không được kết nối!");

    const message = JSON.stringify({ action, payload });
    client.write(message + "\n");

    return new Promise((resolve) => {
        client!.once("data", (data) => {
            try {
                const str = data.toString().trim();
                const result = JSON.parse(str);
                resolve(result);
            } catch {
                resolve({ ok: false, error: "Phản hồi JSON không hợp lệ" });
            }
        });
    });
});

ipcMain.handle("tcp:getClient", () => {
    return client ? true : null;
});

ipcMain.handle("tcp:getServerIp", () => {
    return serverIp;
});

ipcMain.handle("tcp:closeConnection", () => {
    client?.destroy();
    client = null;
    serverIp = "";
});