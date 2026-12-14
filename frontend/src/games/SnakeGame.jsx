import React, { useCallback, useEffect, useRef, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import GameShell from "../components/GameShell";

const SIZE = 20;
const initialSnake = [{x: 8,y: 10},{x: 7,y: 10},{x: 6,y: 10}];
const randomFood = snake => {
  let food;
  do { food = { x: Math.floor(Math.random()*SIZE), y: Math.floor(Math.random()*SIZE) }; }
  while (snake.some(p => p.x===food.x && p.y===food.y));
  return food;
};

export default function SnakeGame() {
  const [snake, setSnake] = useState(initialSnake);
  const [food, setFood] = useState({x:14,y:10});
  const [direction, setDirection] = useState({x:1,y:0});
  const [score, setScore] = useState(0);
  const [running, setRunning] = useState(false);
  const [over, setOver] = useState(false);
  const [message, setMessage] = useState("");
  const directionRef = useRef(direction);
  const { refreshUser } = useAuth();

  const endGame = useCallback(async finalScore => {
    setRunning(false); setOver(true);
    try {
      const { data } = await api.post("/games/snake/score", { score: finalScore });
      setMessage(`Game over · ${finalScore} điểm · +${data.result.xpEarned} XP`);
      await refreshUser();
    } catch (err) { setMessage(err.response?.data?.message || "Không thể lưu kết quả."); }
  }, [refreshUser]);

  useEffect(() => {
    const onKey = e => {
      const map = {
        ArrowUp:{x:0,y:-1}, w:{x:0,y:-1}, ArrowDown:{x:0,y:1}, s:{x:0,y:1},
        ArrowLeft:{x:-1,y:0}, a:{x:-1,y:0}, ArrowRight:{x:1,y:0}, d:{x:1,y:0}
      };
      const next = map[e.key] || map[e.key.toLowerCase()];
      if (!next) return;
      e.preventDefault();
      if (next.x !== -directionRef.current.x || next.y !== -directionRef.current.y) {
        directionRef.current = next; setDirection(next);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setSnake(current => {
        const dir = directionRef.current;
        const head = {x:current[0].x+dir.x, y:current[0].y+dir.y};
        const eating = head.x===food.x && head.y===food.y;
        const body = eating ? current : current.slice(0,-1);
        if (head.x<0 || head.x>=SIZE || head.y<0 || head.y>=SIZE || body.some(p=>p.x===head.x && p.y===head.y)) {
          setTimeout(() => endGame(score), 0);
          return current;
        }
        const next = [head, ...current];
        if (!eating) next.pop();
        else {
          setScore(s=>s+10);
          setFood(randomFood(next));
        }
        return next;
      });
    }, 125);
    return () => clearInterval(timer);
  }, [running, food, score, endGame]);

  const start = () => {
    setSnake(initialSnake); setFood({x:14,y:10}); directionRef.current={x:1,y:0}; setDirection({x:1,y:0});
    setScore(0); setOver(false); setMessage(""); setRunning(true);
  };

  return <GameShell title="Snake Game" subtitle="Dùng phím mũi tên hoặc WASD để điều khiển rắn.">
    <div className="game-toolbar"><span>Score: <b>{score}</b></span><span>{running?"● Playing":over?"Game over":"Ready"}</span><button className="button button-small" onClick={start}>{over?"Play again":"Start game"}</button></div>
    <div className="snake-board" role="img" aria-label="Snake game board">
      {Array.from({length:SIZE*SIZE},(_,i)=>{
        const x=i%SIZE,y=Math.floor(i/SIZE);
        const isHead=snake[0]?.x===x&&snake[0]?.y===y;
        const isBody=snake.some((p,index)=>index>0&&p.x===x&&p.y===y);
        const isFood=food.x===x&&food.y===y;
        return <div key={i} className={`snake-cell ${isHead?"snake-head":isBody?"snake-body":isFood?"snake-food":""}`}></div>;
      })}
    </div>
    {message && <div className="notice success">{message}</div>}
    <p className="game-hint">Mỗi thức ăn: +10 điểm. Tránh tường và thân rắn.</p>
  </GameShell>;
}
