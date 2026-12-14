import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function GameShell({ title, subtitle, children }) {
  return <section className="game-page">
    <Link to="/" className="back-link"><ArrowLeft size={16}/> Back to games</Link>
    <div className="section-heading"><div><div className="eyebrow">MINI GAME ARENA</div><h1>{title}</h1><p>{subtitle}</p></div></div>
    {children}
  </section>;
}
