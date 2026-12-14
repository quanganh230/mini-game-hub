import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Auth({ mode }) {
  const isRegister = mode === "register";
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      if (isRegister) await register(form);
      else await login({ email: form.email, password: form.password });
      navigate(location.state?.from || "/");
    } catch (err) { setError(err.response?.data?.message || "Không thể xác thực tài khoản."); }
    finally { setBusy(false); }
  };

  return <div className="auth-wrap"><form className="auth-card" onSubmit={submit}>
    <div className="auth-icon">🎮</div><div className="eyebrow">WELCOME TO MINIHUB</div>
    <h1>{isRegister ? "Create account" : "Welcome back"}</h1>
    <p>{isRegister ? "Tạo tài khoản để lưu điểm và thành tích." : "Đăng nhập để tiếp tục cuộc chơi."}</p>
    {isRegister && <label>Username<input name="username" value={form.username} onChange={change} minLength="3" maxLength="24" required placeholder="Tên hiển thị"/></label>}
    <label>Email<input type="email" name="email" value={form.email} onChange={change} required placeholder="you@example.com"/></label>
    <label>Password<input type="password" name="password" value={form.password} onChange={change} minLength="8" required placeholder="Ít nhất 8 ký tự"/></label>
    {error && <div className="notice error">{error}</div>}
    <button className="button full" disabled={busy}>{busy ? "Đang xử lý..." : isRegister ? "Create account" : "Sign in"}</button>
    <div className="auth-switch">{isRegister ? "Đã có tài khoản?" : "Chưa có tài khoản?"} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Đăng nhập" : "Đăng ký"}</Link></div>
  </form></div>;
}
