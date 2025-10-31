import { formatTime } from "../config/formatTime";
import type { MailMeta } from "../types";

type MailProps = {
    mail: MailMeta,
    onSelectedMail: () => void
}

export function Mail({ mail, onSelectedMail }: MailProps) {
    return (
        <div
            style={{
                position: "absolute",
                right: 0,
                top: 0,
                bottom: 0,
                width: "calc(100% - 320px)",
                background: "#fffdf8",
                borderLeft: "1px solid var(--color-border)",
                padding: "24px",
                overflowY: "auto",
                transition: "all var(--transition)",
            }}
        >
            {/* close */}
            <div style={{ textAlign: "right" }}>
                <span style={{ cursor: "pointer" }} onClick={() => onSelectedMail()}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#6b3c07" d="m12 13.4l-4.9 4.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7l4.9-4.9l-4.9-4.9q-.275-.275-.275-.7t.275-.7t.7-.275t.7.275l4.9 4.9l4.9-4.9q.275-.275.7-.275t.7.275t.275.7t-.275.7L13.4 12l4.9 4.9q.275.275.275.7t-.275.7t-.7.275t-.7-.275z" /></svg>
                </span>
            </div>

            {/* Header */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "24px",
                    borderBottom: "1px solid var(--color-border)",
                    paddingBottom: "12px",
                }}
            >
                <h2
                    style={{
                        fontSize: "1.2rem",
                        fontWeight: 600,
                        color: "var(--color-primary)",
                        margin: 0,
                        lineHeight: 1.2,
                        maxWidth: "80%",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                    }}
                >
                    {mail.subject}
                </h2>
                <span
                    style={{
                        fontSize: "0.9rem",
                        color: "#8d7a68",
                    }}
                >
                    {formatTime(mail.timestamp)}
                </span>
            </div>

            {/* Sender Info */}
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "16px",
                }}
            >
                <div
                    style={{
                        width: "42px",
                        height: "42px",
                        borderRadius: "50%",
                        background: "#f0d9b5",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 600,
                        color: "var(--color-primary)",
                        fontSize: "1rem",
                    }}
                >
                    {mail.from?.[0]?.toUpperCase() || "?"}
                </div>
                <div style={{ flex: 1 }}>
                    <h4
                        style={{
                            fontSize: "1rem",
                            margin: "0 0 2px",
                            fontWeight: 600,
                            color: "var(--color-primary)",
                        }}
                    >
                        {mail.from}
                    </h4>
                    <p
                        style={{
                            fontSize: "0.9rem",
                            color: "#a47a3a",
                            margin: 0,
                        }}
                    >
                        Đến: {mail.to || "Tôi"}
                    </p>
                </div>
            </div>

            {/* Body */}
            <div
                style={{
                    fontSize: "1rem",
                    lineHeight: 1.7,
                    color: "#5c4a3a",
                    whiteSpace: "pre-wrap",
                    background: "#fffaf2",
                    borderRadius: "8px",
                    padding: "18px 22px",
                    boxShadow: "inset 0 0 4px rgba(0,0,0,0.05)",
                }}
            >
                {mail.body || "(Không có nội dung)"}
            </div>
        </div>
    );
}