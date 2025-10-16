import React, { useState, useEffect } from "react";
import GameBoard from "./GameBoard";
import StatsChart from "./StatsChart";

export default function App() {
  const [balance, setBalance] = useState(5000);
  const [bet, setBet] = useState(100);
  const [bombs, setBombs] = useState(3);
  const [message, setMessage] = useState("Ready to play?");
  const [gameActive, setGameActive] = useState(false);
  const [safeTiles, setSafeTiles] = useState(0);
  const [bombPositions, setBombPositions] = useState([]);
  const [revealed, setRevealed] = useState([]);
  const [chartData, setChartData] = useState([5000]);
  const [multiplier, setMultiplier] = useState(1);

  // Fetch API example — get random bonus multipliers (demo)
  useEffect(() => {
    const fetchBonus = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products/1");
        const data = await res.json();
        console.log("API Bonus fetched:", data.title);
      } catch (err) {
        console.error("Error fetching API data:", err);
      }
    };
    fetchBonus();
  }, []);

  const startGame = () => {
    if (bet > balance) {
      setMessage("❌ Not enough balance!");
      return;
    }

    const bombsSet = [];
    while (bombsSet.length < bombs) {
      const pos = Math.floor(Math.random() * 25);
      if (!bombsSet.includes(pos)) bombsSet.push(pos);
    }

    setBombPositions(bombsSet);
    setRevealed([]);
    setSafeTiles(0);
    setBalance((prev) => prev - bet);
    setGameActive(true);
    setMessage("🎮 Game started! Click tiles...");
    setMultiplier(1);
  };

  const revealTile = (index) => {
    if (!gameActive || revealed.includes(index)) return;

    const updated = [...revealed, index];
    setRevealed(updated);

    if (bombPositions.includes(index)) {
      setGameActive(false);
      setMessage("💥 BOMB! You lost!");
      setMultiplier(1);
      // Push current balance state to chart (loss)
      setChartData((prev) => [...prev, balance]);
      return;
    }

    const newSafe = safeTiles + 1;
    setSafeTiles(newSafe);
    // simple multiplier progression
    const multipliers = [1.1,1.2,1.4,1.7,2.0,2.5,3.0,4.0,5.0,7.0];
    const idx = Math.min(newSafe - 1, multipliers.length - 1);
    const newMultiplier = multipliers[idx];
    setMultiplier(newMultiplier);
    setMessage("✨ Safe! Keep going or cash out?");
  };

  const cashOut = () => {
    const winnings = bet * multiplier;
    setBalance((prev) => {
      const updated = prev + winnings;
      // update chart with the new balance after cash out
      setChartData((prevChart) => [...prevChart, updated]);
      return updated;
    });
    setGameActive(false);
    setMessage(`💰 Cashed out $${winnings.toFixed(2)}!`);
    setRevealed([]);
    setBombPositions([]);
    setSafeTiles(0);
    setMultiplier(1);
  };

  return (
    <div className="container py-4 text-center text-light">
      <h1 className="mb-3 text-success">⛏️ Bomb Mining</h1>
      <p>{message}</p>

      <div className="row justify-content-center mb-3">
        <div className="col-md-3 mb-2">
          <input
            type="number"
            className="form-control text-center"
            value={bet}
            onChange={(e) => setBet(Number(e.target.value))}
            min="1"
          />
          <small className="text-muted">Bet Amount</small>
        </div>
        <div className="col-md-3 mb-2">
          <input
            type="number"
            className="form-control text-center"
            value={bombs}
            onChange={(e) => setBombs(Number(e.target.value))}
            min="1"
            max="20"
          />
          <small className="text-muted">Number of Bombs</small>
        </div>
      </div>

      <div className="d-flex justify-content-center gap-3 mb-4">
        <button
          className="btn btn-success px-4"
          onClick={startGame}
          disabled={gameActive}
        >
          Start
        </button>
        <button
          className="btn btn-warning px-4"
          onClick={cashOut}
          disabled={!gameActive}
        >
          Cash Out
        </button>
      </div>

      <div className="mb-4">
        <h5>💰 Balance: ${balance.toFixed(2)}</h5>
        <h6>💎 Safe Tiles: {safeTiles}</h6>
        <h6>⭐ Multiplier: {multiplier.toFixed(2)}x</h6>
      </div>

      <GameBoard
        revealed={revealed}
        bombPositions={bombPositions}
        gameActive={gameActive}
        onReveal={revealTile}
      />

      <div className="mt-4 bg-dark p-3 rounded">
        <StatsChart chartData={chartData} />
      </div>
    </div>
  );
}
