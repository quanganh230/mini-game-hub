import React, { useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import GameShell from "../components/GameShell";

const segments = [0,5,10,20,50,100];
export default function LuckyWheel() {
  const [busy, setBusy] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [reward, setReward] = useState(null);
  const [message, setMessage] = useState("");
  const { refreshUser } = useAuth();

  const spin = async () => {
    if (busy) return;
    setBusy(true); setReward(null); setMessage("");
    try {
      const { data } = await api.post("/games/lucky-wheel/spin");
      setRotation(r => r + 1440 + Math.random()*360);
      setTimeout(async () => {
        setReward(data.reward);
        setMessage(`Bạn nhận được ${data.reward} XP!`);
        await refreshUser();
        setBusy(false);
      }, 1800);
    } catch (err) {
      setMessage(err.response?.data?.message || "Không thể quay vòng quay.");
      setBusy(false);
    }
  };

  return <GameShell title="Lucky Wheel" subtitle="Nhấn quay để nhận phần thưởng XP ngẫu nhiên.">
    <div className="wheel-wrap"><div className="wheel-pointer">▼</div><div className="wheel" style={{transform:`rotate(${rotation}deg)`}}>{segments.map((n,i)=><div key={n} className={`wheel-label label-${i}`}><b>{n}</b><small>XP</small></div>)}</div><div className="wheel-center">🎡</div></div>
    <div className="wheel-action"><button className="button" disabled={busy} onClick={spin}>{busy?"Đang quay...":"SPIN THE WHEEL"}</button></div>
    {message && <div className="notice success">{message}</div>}
    <p className="game-hint">Phần thưởng được máy chủ lựa chọn và xác nhận. Các mức thưởng: {segments.join(" · ")} XP.</p>
  </GameShell>;
}
