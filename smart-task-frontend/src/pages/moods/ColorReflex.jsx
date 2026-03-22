import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const colors = ["red", "blue", "green", "yellow", "purple", "orange"];

const ColorReflexGame = () => {
  const navigate = useNavigate();

  const [activeIndex, setActiveIndex] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(40);
  const [gameOver, setGameOver] = useState(false);
  const [message, setMessage] = useState("");
  const [score, setScore] = useState(0);

  // Start Game
  const startGame = () => {
    setIsRunning(true);
    setGameOver(false);
    setTimeLeft(40);
    setScore(0);
    setMessage("Focus and click the blinking color!");
  };

  // Timer Countdown
  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          setGameOver(true);
          setMessage("🏆 You Survived Full 40 Seconds!");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  // Blinking Logic (Comfortable Speed)
  useEffect(() => {
    if (!isRunning) return;

    let timeout;

    const blink = () => {
      const random = Math.floor(Math.random() * colors.length);
      setActiveIndex(random);

      timeout = setTimeout(() => {
        setActiveIndex(null);
      }, 900); // visible time
    };

    blink();

    const interval = setInterval(() => {
      blink();
    }, 1300); // total cycle time

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [isRunning]);

  // Handle Click
  const handleClick = (index) => {
    if (!isRunning) return;

    if (index === activeIndex) {
      setScore((prev) => prev + 1);
      setMessage("🔥 Good!");
    } else {
      setIsRunning(false);
      setGameOver(true);
      setMessage("❌ Wrong Color! Game Over!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-r from-indigo-500 to-purple-600 text-white p-6">
      <h1 className="text-3xl font-bold mb-4">🎨 Color Reflex Challenge</h1>

      <p className="mb-4 text-lg">⏳ Time Left: {timeLeft}s</p>

      <div className="grid grid-cols-3 gap-6 mb-6">
        {colors.map((color, index) => (
          <div
            key={index}
            onClick={() => handleClick(index)}
            className={`w-24 h-24 rounded-xl cursor-pointer transition-all duration-200 ${
              activeIndex === index
                ? "scale-110 shadow-2xl"
                : "opacity-80"
            }`}
            style={{ backgroundColor: color }}
          ></div>
        ))}
      </div>

      <p className="text-lg mb-4">{message}</p>

      {!isRunning && !gameOver && (
        <button
          onClick={startGame}
          className="bg-black px-6 py-3 rounded-lg text-white"
        >
          Start Game
        </button>
      )}

      {gameOver && (
        <div className="mt-8 bg-white text-black p-8 rounded-xl shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-4">💥 Game Over!</h2>

          <p className="text-lg mb-2">
            ⏳ You survived: <strong>{40 - timeLeft} seconds</strong>
          </p>

          <p className="text-lg mb-4">
            🎯 Correct Clicks: <strong>{score}</strong>
          </p>

          <p className="text-xl font-semibold mb-6">
            {score > 25
              ? "⚡ Insane reflexes! You're a machine!"
              : score > 15
              ? "🔥 Great focus! Keep improving!"
              : "🙂 Good try! Stay calm and react faster!"}
          </p>

          <button
            onClick={startGame}
            className="bg-black text-white px-6 py-3 rounded-lg mr-4"
          >
            Play Again
          </button>

          <button
            onClick={() => navigate("/mind-game")}
            className="bg-gray-600 text-white px-6 py-3 rounded-lg"
          >
            Back
          </button>
        </div>
      )}
    </div>
  );
};

export default ColorReflexGame;
