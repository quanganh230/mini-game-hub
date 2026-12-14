import React, { useEffect, useState } from "react";
import { Sparkles, Trophy, Zap } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import GameCard from "../components/GameCard";

export default function Home() {
  const [games, setGames] = useState([]);
  const [error, setError] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    api.get("/games").then(({ data }) => setGames(data.games)).catch(() => setError("Không thể tải danh sách game. Hãy kiểm tra backend."));
  }, []);

  return <div className="home">
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><Sparkles size={14}/> YOUR DAILY ARCADE</div>
        <h1>Play more.<br/><span>Level up.</span></h1>
        <p>Chọn trò chơi yêu thích, phá kỷ lục cá nhân và leo hạng trên bảng xếp hạng Mini Game Hub.</p>
        {!user && <a href="/register" className="button">Tạo tài khoản miễn phí <span>↗</span></a>}
        {user && <div className="welcome-line">Chào mừng trở lại, <b>{user.username}</b>!</div>}
      </div>
      <div className="hero-visual">
        <div className="hero-glow"></div><div className="hero-console">🎮</div>
        <div className="float-chip chip-one"><Zap size={15}/> +XP</div>
        <div className="float-chip chip-two"><Trophy size={15}/> TOP PLAYER</div>
      </div>
      <div className="hero-stats">
        <div><strong>{games.length.toString().padStart(2, "0")}</strong><span>Mini games</span></div>
        <div><strong>{user ? user.xp : "∞"}</strong><span>Your XP</span></div>
        <div><strong>24/7</strong><span>Ready to play</span></div>
      </div>
    </section>
    <section className="games-section">
      <div className="section-heading"><div><div className="eyebrow">PICK YOUR CHALLENGE</div><h2>Game Library</h2><p>Four games. Endless ways to have fun.</p></div><span className="game-count">{games.length} GAMES</span></div>
      {error && <div className="notice error">{error}</div>}
      <div className="game-grid">{games.map(game => <GameCard key={game.slug} game={game}/>)}</div>
    </section>
  </div>;
}
