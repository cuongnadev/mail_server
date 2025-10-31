export function Sidebar({ onCompose }: { onCompose: () => void }) {
    return (
        <aside
            style={{
                width: "260px",
                height: "100vh",
                background: "linear-gradient(180deg, #fff9f3 0%, #ffe8d1 100%)",
                borderRight: "1px solid #f1d7b3",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: "20px 16px",
            }}
        >
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <div>
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "1.6rem",
                            fontWeight: 700,
                            color: "#6b3c07",
                            textAlign: "center",
                            marginBottom: "20px",
                            gap: "10px"
                        }}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24"><path fill="currentColor" d="M10 9c-1.1 0-2 .92-2 2.05c0 .57.22 1.07.59 1.45L12 16l3.42-3.5c.36-.37.58-.89.58-1.45C16 9.92 15.1 9 14 9c-.54 0-1.05.23-1.41.6l-.59.6l-.58-.59A2 2 0 0 0 10 9m2-8.36l9.03 5.65c.58.35.97.98.97 1.71v10c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V8c0-.73.39-1.36.97-1.71zM4 10v8h16v-8l-2 1.25v-.2c0-.55-.12-1.1-.33-1.6L20 8l-8-5l-8 5l2.33 1.45c-.21.5-.33 1.05-.33 1.6v.2z" /></svg>
                        <p>Kiwame Mail</p>
                    </div>

                    <button
                        onClick={onCompose}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px"
                        }}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M20.71 7.04c.39-.39.39-1.04 0-1.41l-2.34-2.34c-.37-.39-1.02-.39-1.41 0l-1.84 1.83l3.75 3.75M3 17.25V21h3.75L17.81 9.93l-3.75-3.75z" /></svg>
                        <p>
                            Soạn thư
                        </p>
                    </button>
                </div>

                {/* Navigation */}
                <nav className="sidebar-nav">
                    <ul>
                        <li>
                            <span style={{ width: "26px", height: "26px" }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24"><path fill="#6b3c07" d="M5.616 20q-.691 0-1.153-.462T4 18.384V5.616q0-.691.463-1.153T5.616 4h12.769q.69 0 1.153.463T20 5.616v12.769q0 .69-.462 1.153T18.384 20zM12 16.616q.8 0 1.494-.403t1.062-1.117q.13-.244.365-.362t.51-.118H19v-9q0-.27-.173-.443T18.385 5H5.615q-.269 0-.442.173T5 5.616v9h3.57q.274 0 .509.118t.365.362q.367.714 1.062 1.117t1.494.402m-.5-5.234V7.192q0-.213.143-.356T12 6.692t.357.144t.143.356v4.189l1.74-1.74q.074-.074.165-.11t.183-.034q.09.003.192.04t.174.11q.16.165.162.353q.003.189-.162.354l-2.389 2.388q-.13.131-.267.184q-.136.053-.298.053t-.298-.053t-.267-.184l-2.389-2.388q-.073-.073-.11-.164q-.036-.092-.036-.183t.037-.19q.036-.098.11-.17q.164-.166.356-.169t.357.163z" /></svg>
                            </span>
                            <p>Hộp thư đến</p>
                        </li>
                        <li style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                            <span style={{ width: "26px", height: "26px" }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24"><path fill="#6b3c07" d="M15.027 12.727q.454-.217.454-.727t-.454-.727l-6.865-3.26q-.404-.192-.783.038T7 8.741v1.936L11 12l-4 1.323v1.937q0 .46.379.689q.379.23.783.038zM5.616 20q-.691 0-1.153-.462T4 18.384V5.616q0-.691.463-1.153T5.616 4h12.769q.69 0 1.153.463T20 5.616v12.769q0 .69-.462 1.153T18.384 20z" /></svg>
                            </span>
                            <p>Đã gửi</p>
                        </li>
                    </ul>
                </nav>
            </div>


            {/* Footer */}
            <div
                style={{
                    fontSize: "0.85rem",
                    textAlign: "center",
                    color: "#a47a3a",
                    padding: "10px 0 0 0",
                    borderTop: "1px solid #f1d7b3",
                }}
            >
                © 2025 Kiwame Mail
            </div>
        </aside>
    );
}
