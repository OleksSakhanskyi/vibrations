import './App.css'
import React, { useState, useRef } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [isStartDisabled, setIsStartDisabled] = useState(false);
  const [isStopDisabled, setIsStopDisabled] = useState(true);

  const timeoutRef = useRef(null);
  const startTimeRef = useRef(null);
  const waitingForReactionRef = useRef(false);

  const resetGame = () => {
    setIsStartDisabled(false);
    setIsStopDisabled(true);
    waitingForReactionRef.current = false;
    startTimeRef.current = null;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  const handleStart = () => {
    setMessage("");
    setIsStartDisabled(true);
    setIsStopDisabled(false);

    const randomDelay = Math.floor(Math.random() * 9000) + 1000;

    timeoutRef.current = setTimeout(() => {
      if (navigator.vibrate) {
        navigator.vibrate(250);
      }

      startTimeRef.current = Date.now();
      waitingForReactionRef.current = true;
    }, randomDelay);
  };

  const handleStop = () => {
    if (!waitingForReactionRef.current) {
      setMessage("Moc brzo");
      resetGame();
      return;
    }

    const reactionTime = Date.now() - startTimeRef.current;
    setMessage(`Reakční čas: ${reactionTime} ms`);
    resetGame();
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <div style={{ height: "50px", marginBottom: "20px", fontSize: "20px" }}>
        {message}
      </div>

      <button onClick={handleStart} disabled={isStartDisabled}>
        START
      </button>

      <button onClick={handleStop} disabled={isStopDisabled}>
        STOP
      </button>
    </div>
  );
}

export default App;