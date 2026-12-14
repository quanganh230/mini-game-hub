import React from 'react';
import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Leaderboard from "./pages/Leaderboard";
import Profile from "./pages/Profile";
import MemoryGame from "./games/MemoryGame";
import RPSGame from "./games/RPSGame";
import SnakeGame from "./games/SnakeGame";
import LuckyWheel from "./games/LuckyWheel";
import AdminDashboard from "./pages/AdminDashboard";

const secured = Component => <ProtectedRoute><Component/></ProtectedRoute>;

export default function App() {
  return <Routes><Route element={<Layout/>}>
    <Route path="/" element={<Home/>}/>
    <Route path="/login" element={<Auth mode="login"/>}/>
    <Route path="/register" element={<Auth mode="register"/>}/>
    <Route path="/leaderboard" element={<Leaderboard/>}/>
    <Route path="/profile" element={secured(Profile)}/>
    <Route path="/admin" element={<AdminRoute><AdminDashboard/></AdminRoute>}/>
    <Route path="/games/memory-card" element={secured(MemoryGame)}/>
    <Route path="/games/rock-paper-scissors" element={secured(RPSGame)}/>
    <Route path="/games/snake" element={secured(SnakeGame)}/>
    <Route path="/games/lucky-wheel" element={secured(LuckyWheel)}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Route></Routes>;
}
