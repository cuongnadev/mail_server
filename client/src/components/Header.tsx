export function Header({ userEmail }: { userEmail: string }) {
    return (
        <header style={{ padding: "16px", display: "flex", justifyContent: "space-between", gap: "40px" }}>
            <div style={{ flex: "1" }}>
                <input 
                    type="text" 
                    placeholder="Tìm kiếm..."
                    style={{ borderRadius: "24px" }}
                />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span>{userEmail}</span>
                <img src={`https://www.gravatar.com/avatar/${btoa(userEmail).slice(0,8)}?d=identicon`} alt="avatar" style={{ width: 36, height: 36, borderRadius: 18 }} />
            </div>
        </header>
    );
}