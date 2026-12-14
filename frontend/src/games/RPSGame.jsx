import React, { useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import GameShell from "../components/GameShell";

const choices = [
  { id: "rock", label: "Búa", icon: "✊" },
  { id: "paper", label: "Bao", icon: "✋" },
  { id: "scissors", label: "Kéo", icon: "✌️" }
];

export default function RPSGame() {
  const [player, setPlayer] = useState(null);
  const [computer, setComputer] = useState(null);
  const [outcome, setOutcome] = useState("");
  const [message, setMessage] = useState("");
  const { refreshUser } = useAuth();

  const play = async choice => {
    const cpu = choices[Math.floor(Math.random() * choices.length)].id;
    const result = choice === cpu ? "draw" :
      ((choice === "rock" && cpu === "scissors") || (choice === "paper" && cpu === "rock") || (choice === "scissors" && cpu === "paper")) ? "win" : "loss";
    setPlayer(choice); setComputer(cpu); setOutcome(result); setMessage("");
    try {
      const { data } = await api.post("/games/rock-paper-scissors/score", { playerChoice: choice, computerChoice: cpu, outcome: result });
      setMessage(`${result === "win" ? "Bạn thắng!" : result === "draw" ? "Hòa!" : "Bạn thua!"} +${data.result.xpEarned} XP`);
      await refreshUser();
    } catch (err) { setMessage(err.response?.data?.message || "Không thể lưu kết quả."); }
  };

  return <GameShell title="Rock Paper Scissors" subtitle="Chọn một biểu tượng để thách đấu với máy.">
    <div className="rps-arena">
      <div className="rps-side"><span className="eyebrow">YOU</span><div className="rps-choice">{choices.find(c=>c.id===player)?.icon || "❔"}</div><b>{choices.find(c=>c.id===player)?.label || "Chọn đi"}</b></div>
      <div className="versus">VS</div>
      <div className="rps-side"><span className="eyebrow">COMPUTER</span><div className="rps-choice">{choices.find(c=>c.id===computer)?.icon || "🤖"}</div><b>{choices.find(c=>c.id===computer)?.label || "Đang chờ"}</b></div>
    </div>
    <div className="rps-options">{choices.map(c=><button key={c.id} className="rps-option" onClick={()=>play(c.id)}><span>{c.icon}</span>{c.label}</button>)}</div>
    {message && <div className={`notice ${outcome==="win"?"success":"info"}`}>{message}</div>}
    <p className="game-hint">Thắng: 100 điểm · Hòa: 20 điểm · Thua: 0 điểm</p>
  </GameShell>;
}
