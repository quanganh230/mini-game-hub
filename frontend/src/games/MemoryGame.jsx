import React, { useEffect, useMemo, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import GameShell from "../components/GameShell";

const symbols = ["🍉","🍋","🍇","🍓","🥝","🍒","🍍","🥑"];
function makeDeck() {
  return [...symbols, ...symbols].map((symbol, index) => ({ id: `${symbol}-${index}`, symbol })).sort(() => Math.random() - 0.5);
}

export default function MemoryGame() {
  const [deck, setDeck] = useState(makeDeck);
  const [open, setOpen] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const [message, setMessage] = useState("");
  const { refreshUser } = useAuth();

  useEffect(() => {
    if (!started || done) return;
    const timer = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(timer);
  }, [started, done]);

  const flip = card => {
    if (done || matched.includes(card.symbol) || open.some(c => c.id === card.id) || open.length === 2) return;
    setStarted(true);
    const next = [...open, card];
    setOpen(next);
    if (next.length === 2) {
      setMoves(m => m + 1);
      if (next[0].symbol === next[1].symbol) {
        setMatched(old => [...old, card.symbol]);
        setOpen([]);
      } else {
        setTimeout(() => setOpen([]), 750);
      }
    }
  };

  useEffect(() => {
    if (matched.length !== symbols.length || done) return;
    setDone(true);
    api.post("/games/memory-card/score", { seconds, moves: Math.max(1, moves) })
      .then(async ({ data }) => { setMessage(`Hoàn thành! +${data.result.xpEarned} XP · ${data.result.score} điểm`); await refreshUser(); })
      .catch(err => setMessage(err.response?.data?.message || "Không thể lưu kết quả."));
  }, [matched, done]);

  const restart = () => { setDeck(makeDeck()); setOpen([]); setMatched([]); setMoves(0); setSeconds(0); setStarted(false); setDone(false); setMessage(""); };
  return <GameShell title="Memory Card" subtitle="Lật hai thẻ và tìm tất cả các cặp hình giống nhau.">
    <div className="game-toolbar"><span>⏱ {seconds}s</span><span>Moves: {moves}</span><span>Pairs: {matched.length}/{symbols.length}</span><button className="button button-small secondary" onClick={restart}>Restart</button></div>
    <div className="memory-grid">{deck.map(card=><button key={card.id} className={`memory-card ${open.some(c=>c.id===card.id)||matched.includes(card.symbol)?"revealed":""} ${matched.includes(card.symbol)?"matched":""}`} onClick={()=>flip(card)}><span>{open.some(c=>c.id===card.id)||matched.includes(card.symbol)?card.symbol:"?"}</span></button>)}</div>
    {done && <div className="notice success">{message} <button className="text-button" onClick={restart}>Chơi lại</button></div>}
  </GameShell>;
}
