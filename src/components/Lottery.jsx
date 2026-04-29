import { useState } from "react";
import Confetti from "react-confetti";
import Ticket from "./Ticket";

function Lottery({ n, winning }) {
  const [ticket, setTicket] = useState("000");
  const [message, setMessage] = useState("Lottery");

  const buyTicket = () => {
    const randomNum = Math.floor(Math.random() * Math.pow(10, n));
    const formatted = String(randomNum).padStart(n, "0");

    const digitsSum = formatted
      .split("")
      .map(Number)
      .reduce((a, b) => a + b, 0);

    const isWinner = digitsSum === winning;
    setTicket(formatted);
    setMessage(
      isWinner ? "🎉 Congratulations, You Won!" : "Better Luck Next Time!"
    );
  };

  return (
    <div className="lottery-card">
      {message.includes("Congratulations") && <Confetti />}
      <h2>Lottery</h2>
      <Ticket ticket={ticket} />
      <button onClick={buyTicket}>Get New Ticket</button>
      <p className="message">{message}</p>
    </div>
  );
}

export default Lottery;
//npm install react-confetti
