import { useState } from "react";
import { sendData } from "../services/tcpClient";
import type { MailResponse } from "../types";

type CreateMailProps = {
    userMail: string,
    onClose: () => void
}

export function CreateMail({ userMail, onClose }: CreateMailProps) {
    const [to, setTo] = useState("");
    const [subject, setSubject] = useState("");
    const [body, setBody] = useState("");
    const [focus, setFocus] = useState(false);

    const handleSend = async () => {
        if (!to || !subject || !body) {
            alert("Vui lòng nhập đầy đủ thông tin trước khi gửi.");
            return;
        }

        console.log("📤 Sending mail:", { to, subject, body });
        try {
            const res = await sendData<MailResponse>("sendMail", {
                from: userMail,
                to,
                subject,
                body
            });

            if (res.ok) {
                setTo("");
                setSubject("");
                setBody("");
                alert("Thư đã được gửi!");
                onClose();
            } else {
                console.error("Mail failed:", res.error);
            }
        } catch (error) {
            alert(`❌ Gửi thất bại do lỗi mạng hoặc server.`);
            console.error("Send mail error:", error);
        }
    };

    const clear = () => {
        setTo("");
        setSubject("");
        setBody("");
    }

    const handleClose = () => {
        clear()
        onClose()
    };

    return (
        <div
            style={{
                position: "absolute",
                bottom: "80px",
                right: "0",
                display: "flex",
                flexDirection: "column",
                width: "480px",
                background: "#fff",
                border: "1px solid var(--color-border)",
                borderRadius: "8px 8px 0 0",
                boxShadow: "0 0 14px rgba(0,0,0,0.15)",
                overflow: "hidden",
                animation: "slideUp 0.3s ease",
            }}
        >
            {/* Header */}
            <div
                style={{
                    background: "linear-gradient(90deg, #ffcf86, #ffe3b8)",
                    padding: "12px 16px",
                    fontWeight: 600,
                    color: "#5b3a0e",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <span>Thư mới</span>
                <span
                    onClick={handleClose}
                    style={{
                        background: "transparent",
                        border: "none",
                        fontSize: "18px",
                        cursor: "pointer",
                        color: "#5b3a0e",
                    }}
                    title="Đóng"
                >
                    ✕
                </span>
            </div>

            {/* Field */}
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px"
                }}
            >
                {/* To */}
                <div style={{ display: "flex", alignItems: "center", borderBottom: "1px solid #e0e0e0", paddingLeft: focus ? "1rem" : "" }}>
                    {focus && <span style={{ color: "#555" }}>Đến:</span>}
                    <input
                        type="text"
                        value={to}
                        onChange={(e) => setTo(e.target.value)}
                        placeholder={focus ? "" : "Người nhận"}
                        style={{
                            flex: 1,
                            border: "none",
                            outline: "none",
                            fontSize: "0.9rem",
                            boxShadow: "none",
                            borderRadius: "0"
                        }}
                        onFocus={() => setFocus(true)}
                        onBlur={() => setFocus(false)}
                    />
                </div>

                {/* subject */}
                <input
                    type="text"
                    placeholder="Tiêu đề"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    style={{
                        flex: 1,
                        border: "none",
                        borderBottom: "1px solid #e0e0e0",
                        borderRadius: "0",
                        outline: "none",
                        fontSize: "0.9rem",
                        boxShadow: "none"
                    }}
                />

                {/* body */}
                <textarea
                    placeholder=""
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    style={{
                        flexGrow: 1,
                        border: "none",
                        outline: "none",
                        borderRadius: "0",
                        resize: "none",
                        fontSize: "0.95rem",
                        padding: "12px 16px",
                        minHeight: "200px",
                        boxShadow: "none"
                    }}
                />
            </div>

            {/* Footer */}
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 16px",
                    borderTop: "1px solid #e0e0e0",
                    background: "#f8f9fa",
                }}
            >
                <div style={{ width: "100%", display: "flex", alignItems: "center", gap: "12px", justifyContent: "space-between" }}>
                    <button
                        onClick={handleSend}
                        style={{
                            width: "16%",
                            border: "none",
                            borderRadius: "20px",
                            padding: "6px 20px",
                            fontSize: "0.9rem",
                        }}
                    >
                        Gửi
                    </button>
                    <span style={{ cursor: "pointer" }} onClick={() => clear()}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#6b3c07" d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z" /></svg>
                    </span>
                </div>
            </div>
        </div>
    );
}
