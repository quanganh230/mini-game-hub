import React, { useEffect, useState } from "react";
import { Award, Gamepad2, Zap } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  useEffect(() => { api.get("/users/me").then(r => setData(r.data)).catch(() => {}); }, []);
  return <section><div className="section-heading"><div><div className="eyebrow">PLAYER ACCOUNT</div><h1>My Profile</h1><p>Thông tin và lịch sử hoạt động của bạn.</p></div></div>
    <div className="profile-banner"><div className="avatar">{user?.username?.[0]?.toUpperCase()}</div><div><h2>{user?.username}</h2><p>{user?.email}</p><span className="role-tag">{user?.role}</span></div></div>
    <div className="profile-stats">
      <div className="stat-card"><Zap/><strong>{data?.user?.xp ?? user?.xp ?? 0}</strong><span>Total XP</span></div>
      <div className="stat-card"><Award/><strong>{data?.user?.totalScore ?? user?.totalScore ?? 0}</strong><span>Total score</span></div>
      <div className="stat-card"><Gamepad2/><strong>{data?.user?.gamesPlayed ?? user?.gamesPlayed ?? 0}</strong><span>Games played</span></div>
    </div>
    <div className="section-heading compact"><div><h2>Recent activity</h2></div></div>
    <div className="panel history-list">{data?.recentResults?.length ? data.recentResults.map(r=><div className="history-row" key={r._id}><div><b>{r.gameSlug}</b><small>{new Date(r.createdAt).toLocaleString()}</small></div><strong>+{r.xpEarned} XP</strong></div>) : <div className="empty-state">Chưa có lượt chơi nào.</div>}</div>
  </section>;
}
