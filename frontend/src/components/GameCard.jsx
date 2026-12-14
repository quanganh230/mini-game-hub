import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function GameCard({ game }) {
  return <Link to={`/games/${game.slug}`} className="game-card">
    <div className={`game-art art-${game.slug}`}>
      <span className="game-emoji">{game.icon}</span>
      <span className="art-orbit"></span>
    </div>
    <div className="game-card-body">
      <div className="eyebrow">{game.category || "ARCADE"}</div>
      <h3>{game.name}</h3>
      <p>{game.description}</p>
      <span className="play-link">Play now <ArrowUpRight size={16}/></span>
    </div>
  </Link>;
}
