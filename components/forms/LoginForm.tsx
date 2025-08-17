"use client";

import { useState } from "react";

export default function LoginForm() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        try {
            const res = await fetch("http://localhost:8080/rest/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });

            if (!res.ok) {
                alert("Sai tên đăng nhập hoặc mật khẩu");
                return;
            }

            const data = await res.json();
            localStorage.setItem("token", data.token); // Lưu token vào localStorage
            window.location.href = "/dashboard";
        } catch (err) {
            console.error("Lỗi đăng nhập:", err);
        }
    }

    return (
        <div className="w-full max-w-md bg-white rounded-xl shadow-md p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 text-center mb-3">
                Đăng nhập
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5" autoComplete="off">
                {/* Username */}
                <input
                    type="text"
                    name="username"
                    placeholder="Tên đăng nhập"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-400"
                />

                {/* Password */}
                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        id="password"
                        name="password"
                        placeholder="Mật khẩu"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-400"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                    >
                        <i
                            className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
                        ></i>
                    </button>
                </div>

                {/* Quên mật khẩu */}
                <div className="text-right">
                    <a href="#" className="text-sm text-blue-500 hover:underline">
                        Quên mật khẩu?
                    </a>
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg"
                >
                    Đăng nhập
                </button>
            </form>

            {/* Đăng ký */}
            <p className="text-center text-sm text-gray-600 mt-6">
                Chưa có tài khoản?
                <a
                    href="/register"
                    className="text-blue-500 font-medium hover:underline"
                >
                    Tạo tài khoản
                </a>
            </p>
        </div>
    );
}
