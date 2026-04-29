import { useState } from "react";
import Lottery from "./components/Lottery";

function App() {
  const [n, setN] = useState(3);
  const [winningSum, setWinningSum] = useState(15);

  return (
    <div className="app">
      <h1 className="title">Lottery Game 🎟️</h1>
      <div className="controls">
        <label>Digits: </label>
        <input
          type="number"
          value={n}
          onChange={(e) => setN(Number(e.target.value))}
          min="1"
        />
        <label>Winning Sum: </label>
        <input
          type="number"
          value={winningSum}
          onChange={(e) => setWinningSum(Number(e.target.value))}
          min="1"
        />
      </div>
      <Lottery n={n} winning={winningSum} sum={winningSum} />
    </div>
  );
}

export default App;
