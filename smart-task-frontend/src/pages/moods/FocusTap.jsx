import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function FocusTap() {
  const navigate = useNavigate();

  const TOTAL_NUMBERS = 25;

  const [numbers, setNumbers] = useState([]);
  const [current, setCurrent] = useState(1);
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [message, setMessage] = useState("Click number 1 to start!");
  const [stars, setStars] = useState("");
  const [rank, setRank] = useState("");
  const [wrongFlash, setWrongFlash] = useState(false);

  // Shuffle numbers
  const shuffleNumbers = () => {
    const arr = Array.from({ length: TOTAL_NUMBERS }, (_, i) => i + 1);
    return arr.sort(() => Math.random() - 0.5);
  };

  const startGame = () => {
    setNumbers(shuffleNumbers());
    setCurrent(1);
    setTime(0);
    setIsRunning(false);
    setIsGameOver(false);
    setMessage("Click number 1 to start!");
    setStars("");
    setRank("");
  };

  useEffect(() => {
    startGame();
  }, []);

  // Timer
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTime(prev => prev + 0.1);
    }, 100);

    return () => clearInterval(interval);
  }, [isRunning]);

  const handleClick = (num) => {
    if (isGameOver) return;

    if (num === 1 && !isRunning) {
      setIsRunning(true);
    }

    if (num === current) {
      if (current === TOTAL_NUMBERS) {
        setIsRunning(false);
        setIsGameOver(true);
        calculateResult(time);
      }
      setCurrent(prev => prev + 1);
      setMessage(`Great! Now click ${current + 1}`);
    } else {
      setWrongFlash(true);
      setMessage("❌ Wrong number! Stay focused!");
      setTimeout(() => setWrongFlash(false), 300);
    }
  };

  // ⭐ Result Calculation
  const calculateResult = (finalTime) => {
    let totalStars = 1;
    let levelRank = "🔄 Improving Mind";

    if (finalTime < 40) {
      totalStars = 3;
      levelRank = "⚡ Neural Speedster";
    } else if (finalTime < 50) {
      totalStars = 2;
      levelRank = "🎯 Focus Master";
    }

    setRank(levelRank);

    let count = 0;
    const interval = setInterval(() => {
      count++;
      setStars("⭐".repeat(count));
      if (count === totalStars) clearInterval(interval);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-100 to-purple-200">

      {/* Header */}
      <div className="bg-purple-600 text-white py-4 px-6 flex justify-between items-center shadow-md">
        <h1 className="text-xl font-bold">🎯 Focus Tap Challenge</h1>
        <button
          onClick={() => navigate("/mind-game")}
          className="bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200"
        >
          Back
        </button>
      </div>

      <div className="max-w-5xl mx-auto mt-8 px-4">

        {!isGameOver && (
          <>
            <div className="flex justify-between mb-4 font-semibold text-lg">
              <span>Next: {current}</span>
              <span>⏱ Time: {time.toFixed(1)}s</span>
            </div>

            <div
              className={`grid grid-cols-5 gap-4 p-4 rounded-xl shadow-lg bg-white transition ${
                wrongFlash ? "bg-red-200" : ""
              }`}
            >
              {numbers.map((num) => (
                <button
                  key={num}
                  onClick={() => handleClick(num)}
                  className="p-4 bg-purple-500 text-white rounded-lg text-lg font-bold hover:bg-purple-600 transition"
                >
                  {num}
                </button>
              ))}
            </div>

            <p className="mt-4 text-center font-semibold text-gray-700">
              {message}
            </p>
          </>
        )}

        {isGameOver && (
          <div className="text-center mt-8 bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4">
              🎉 Completed in {time.toFixed(1)} seconds!
            </h2>

            <div className="text-4xl mb-4">{stars}</div>

            <p className="text-xl font-bold mb-2">{rank}</p>

            <button
              onClick={startGame}
              className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition mr-4"
            >
              Play Again
            </button>

            <button
              onClick={() => navigate("/mind-game")}
              className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition"
            >
              Back to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default FocusTap;
