import { useState } from "react";
import { sendData } from "../services/tcpClient";
import type { LoginResponse } from "../types";

export function Login({ onSwitch, onLogin }: { onSwitch: () => void, onLogin: (email: string) => void }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState('');

    const handleLogin = async () => {
        if(!email || !password) {
            setError("😅 Bạn quên nhập Email hoặc Mật khẩu rồi kìa!");
            return;
        }

        try {
            const res = await sendData<LoginResponse>("login", { email, password });

            if(res.ok && res.user) {
                onLogin(res.user.email)
            } else {
                setError("😕 Hình như Email hoặc Mật khẩu chưa đúng, thử lại nhé!");
            }

        } catch (err: unknown) {
            if (err instanceof Error)
                setError(`😵 Oops! ${err.message || "Đăng nhập không thành công, thử lại sau nhé!"}`);
            else
                setError("😬 Có lỗi gì đó rồi... Bạn thử lại lần nữa nha!");
        }
    }

    return (
        <div className="login_container">
            <h2>Đăng nhập</h2>
            <input 
                type="text" 
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
            <button onClick={handleLogin}>Đăng nhập</button>
            <p>
                <a onClick={() => onSwitch()}>Chưa có tài khoản? Đăng ký</a>
            </p>
        </div>
    );
}