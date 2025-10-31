import { useState } from "react";
import { sendData } from "../services/tcpClient";
import type { LoginResponse } from "../types";

export function Register({ onSwitch }: { onSwitch: () => void }) {
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState('');

    const handleRegister = async () => {
        if(!email || !username || !password) {
            setError("Oops 😅! Bạn quên nhập một vài thông tin rồi kìa.");
            return;
        }

        try{
            const res = await sendData<LoginResponse>("register", { email, username, password });

            if(res.ok && res.user) {
                alert('Đăng ký thành công — vui lòng đăng nhập');
                onSwitch()
            }
        } catch (err: unknown) {
            if (err instanceof Error)
                setError(`😵 Oops! ${err.message || "Đăng ký không thành công, thử lại sau nhé!"}`);
            else
                setError("😬 Có lỗi gì đó rồi... Bạn thử lại lần nữa nha!");
        }
    }

    return (
        <div className="login_container">
            <h2>Đăng ký</h2>
            <input 
                type="text" 
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input 
                type="text" 
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />
            <input 
                type="text" 
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
            <button onClick={handleRegister}>Đăng ký</button>
            <p>
                <a onClick={() => onSwitch()}>Đã có tài khoản? Đăng nhập ngay</a>
            </p>
        </div>
    );
}