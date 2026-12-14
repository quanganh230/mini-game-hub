import React, { useEffect, useState } from "react";
import { Trophy } from "lucide-react";
import api from "../services/api";

export default function Leaderboard() {
  const [rows, setRows] = useState([]);
  useEffect(() => { api.get("/leaderboard").then(({ data }) => setRows(data.leaderboard)).catch(() => {}); }, []);
  return <section><div className="section-heading"><div><div className="eyebrow">THE HALL OF FAME</div><h1>Leaderboard</h1><p>Những người chơi tích lũy XP nhiều nhất.</p></div><Trophy size={34} className="gold-icon"/></div>
    <div className="panel table-panel">{rows.length ? <table><thead><tr><th>Rank</th><th>Player</th><th>Games</th><th>Total score</th><th>XP</th></tr></thead><tbody>{rows.map((u,i)=><tr key={u._id}><td><span className={`rank rank-${i+1}`}>{i+1}</span></td><td><b>{u.username}</b></td><td>{u.gamesPlayed}</td><td>{u.totalScore.toLocaleString()}</td><td className="xp-cell">{u.xp.toLocaleString()} XP</td></tr>)}</tbody></table> : <div className="empty-state">Chưa có dữ liệu xếp hạng. Hãy là người đầu tiên chơi!</div>}</div>
  </section>;
}
