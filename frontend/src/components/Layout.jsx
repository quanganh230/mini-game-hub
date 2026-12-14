import React from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { Gamepad2, Trophy, UserRound, LogOut, Home } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();
  return <div className="app-shell">
    <header className="topbar">
      <Link to="/" className="brand"><span className="brand-mark"><Gamepad2 size={22}/></span> MINI<span>HUB</span></Link>
      <nav>
        <NavLink to="/" end><Home size={16}/> Home</NavLink>
        <NavLink to="/leaderboard"><Trophy size={16}/> Leaderboard</NavLink>
        {user && <NavLink to="/profile"><UserRound size={16}/> Profile</NavLink>}
        {user?.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
      </nav>
      <div className="account">
        {user ? <>
          <span className="user-pill">👤 {user.username} <b>{user.xp} XP</b></span>
          <button className="icon-button" title="Đăng xuất" onClick={logout}><LogOut size={17}/></button>
        </> : <Link className="button button-small" to="/login">Đăng nhập</Link>}
      </div>
    </header>
    <main className="page"><Outlet/></main>
    <footer>MINI GAME HUB <span>·</span> Play smart. Level up.</footer>
  </div>;
}
