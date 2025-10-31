import { useState } from "react";
import { connectToServer } from "../services/tcpClient";

export function ConnectServer({ onConnected }: { onConnected: () => void }) {
    const [ip, setIp] = useState('');
    const [error, setError] = useState('');

    const handleConnect = async () => {
        if (!ip) {
            setError("⚠️ Vui lòng nhập IP Server (VD: 192.168.1.15)");
            return;
        }

        try {
            console.log(ip);

            await connectToServer(ip);
            onConnected()
        } catch (err: unknown) {
            if (err instanceof Error)
                setError(`${err.message}` || "❌ Không thể kết nối tới máy chủ. Hãy kiểm tra IP hoặc server.");
            else
                setError("❌ Lỗi không xác định khi kết nối tới máy chủ.");
        }
    };

    return (
        <div className="login_container">
            <h2>Kết nối đến Mail Server</h2>
            <input
                type="text"
                placeholder="Nhập IP (VD: 192.168.1.15)"
                value={ip}
                onChange={(e) => setIp(e.target.value)}
            />
            {error && (
                <p
                    style={{
                        color: "#d7263d",
                        fontSize: "0.9rem",
                        textAlign: "center",
                        background: "#fff0f0",
                        padding: "6px 10px",
                        borderRadius: "6px",
                        width: "100%",
                    }}
                >
                    {error}
                </p>
            )}
            <div style={{ width: "100%" }}>
                <button
                    onClick={handleConnect}
                >
                    🔗 Kết nối
                </button>
            </div>
        </div>
    );
}