import React, { useEffect, useState } from "react";
import { Users, Gamepad2, Trophy, RefreshCw } from "lucide-react";
import api from "../services/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  const load = async () => {
    setError("");
    try {
      const [s, u] = await Promise.all([api.get("/admin/stats"), api.get("/admin/users")]);
      setStats(s.data);
      setUsers(u.data.users);
    } catch (err) {
      setError(err.response?.data?.message || "Không tải được dữ liệu quản trị.");
    }
  };

  useEffect(() => { load(); }, []);

  return <section>
    <div className="section-heading">
      <div><div className="eyebrow">SYSTEM CONTROL</div><h1>Admin Dashboard</h1><p>Tổng quan hoạt động của Mini Game Hub.</p></div>
      <button className="button button-small secondary" onClick={load}><RefreshCw size={15}/> Refresh</button>
    </div>
    {error && <div className="notice error">{error}</div>}
    <div className="profile-stats">
      <div className="stat-card"><Users/><strong>{stats?.users ?? "—"}</strong><span>Total users</span></div>
      <div className="stat-card"><Gamepad2/><strong>{stats?.results ?? "—"}</strong><span>Game sessions</span></div>
      <div className="stat-card"><Trophy/><strong>{stats?.games?.length ?? "—"}</strong><span>Active game types</span></div>
    </div>
    <div className="section-heading compact"><div><h2>Game activity</h2></div></div>
    <div className="panel table-panel">
      <table><thead><tr><th>Game</th><th>Sessions</th><th>Total score</th></tr></thead>
        <tbody>{(stats?.games || []).map(g=><tr key={g._id}><td><b>{g._id}</b></td><td>{g.plays}</td><td>{g.score.toLocaleString()}</td></tr>)}</tbody>
      </table>
      {!stats?.games?.length && <div className="empty-state">Chưa có lượt chơi.</div>}
    </div>
    <div className="section-heading compact" style={{marginTop:32}}><div><h2>Registered users</h2></div></div>
    <div className="panel table-panel">
      <table><thead><tr><th>Username</th><th>Email</th><th>Role</th><th>XP</th><th>Games</th></tr></thead>
        <tbody>{users.map(u=><tr key={u._id}><td><b>{u.username}</b></td><td>{u.email}</td><td>{u.role}</td><td>{u.xp}</td><td>{u.gamesPlayed}</td></tr>)}</tbody>
      </table>
    </div>
  </section>;
}
