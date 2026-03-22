import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AngryMood() {
  const navigate = useNavigate();

  const [isRunning, setIsRunning] = useState(false);
  const [emojis, setEmojis] = useState([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [finalScore, setFinalScore] = useState(null);

  const angryEmojis = [
    "😠","😡","🤬","😤","🤯","😾","👿",
    "👊","👎","🤷","🙅",
    "💣","⚡","🔥","💥","🌋"
  ];

  // ⭐ Star Rating Logic
  const getStars = (score) => {
    if (score >= 90) return "⭐⭐⭐";
    if (score >= 75) return "⭐⭐";
    return "⭐";
  };

  // 🔥 Start Game
  const startGame = () => {
    setIsRunning(true);
    setScore(0);
    setTimeLeft(30);
    setFinalScore(null);
    setEmojis([]);
  };

  // ⏳ Timer Countdown
  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsRunning(false);
          setFinalScore(score);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, score]);

  //  Spawn Falling Emojis
  useEffect(() => {
    if (!isRunning) return;

    const spawnInterval = setInterval(() => {
      const newEmoji = {
        id: Date.now() + Math.random(),
        value:
          angryEmojis[Math.floor(Math.random() * angryEmojis.length)],
        left: Math.random() * 90,
        top: 0,
      };

      setEmojis((prev) => [...prev, newEmoji]);
    }, 500);

    return () => clearInterval(spawnInterval);
  }, [isRunning]);

  // ⬇ Move Emojis Down
  useEffect(() => {
    if (!isRunning) return;

    const moveInterval = setInterval(() => {
      setEmojis((prev) =>
        prev
          .map((emoji) => ({
            ...emoji,
            top: emoji.top + 6,
          }))
          .filter((emoji) => emoji.top < 400)
      );
    }, 100);

    return () => clearInterval(moveInterval);
  }, [isRunning]);

  // Kill Emoji
  const handleClick = (id) => {
    setScore((prev) => prev + 1);
    setEmojis((prev) => prev.filter((e) => e.id !== id));
  };
// Result Message Logic
const getMessage = (score) => {
    if (score >= 80) return "🔥 YOUUU NAILED IT!!!! Absolute Rage Master!";
    if (score >= 60) return "😎 Not bad! Your anger is under control!";
    return "😅 Calm down warrior… try again and smash harder!";
  };
  
  return (
    <div className="min-h-screen bg-red-50">

      {/* HEADER */}
      <div className="bg-red-600 text-white py-4 px-6 flex justify-between items-center shadow-md">
        <h1 className="text-xl font-bold">😡 Rage Mode</h1>
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-white text-red-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200"
        >
          Back
        </button>
      </div>

      <div className="max-w-4xl mx-auto mt-8 p-4">

        {/* START SCREEN */}
        {!isRunning && finalScore === null && (
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6">
              💣 Destroy The Angry Emojis!
            </h2>
            <button
              onClick={startGame}
              className="bg-red-600 text-white px-8 py-4 rounded-lg text-lg hover:bg-red-700 transition"
            >
              Start Rage Mode
            </button>
          </div>
        )}

        {/* GAME AREA */}
        {isRunning && (
          <div className="relative h-96 bg-white rounded-xl shadow-md overflow-hidden border">

            <div className="flex justify-between p-4 font-semibold text-lg">
              <span>⏳ Time: {timeLeft}s</span>
              <span>🔥 Kill: {score}</span>
            </div>

            {emojis.map((emoji) => (
              <div
                key={emoji.id}
                onClick={() => handleClick(emoji.id)}
                className="absolute text-3xl cursor-pointer select-none hover:scale-125 transition-transform"
                style={{
                  top: `${emoji.top}px`,
                  left: `${emoji.left}%`,
                }}
              >
                {emoji.value}
              </div>
            ))}
          </div>
        )}

        {/* RESULT SCREEN */}
        {!isRunning && finalScore !== null && (
          <div className="text-center mt-6">
            <h2 className="text-3xl font-bold mb-4">
              💥 Your Kill is: {finalScore}
            </h2>

            <div className="text-4xl mb-6">
              {getStars(finalScore)}
            </div>
            <p className="text-xl font-semibold text-gray-700 mb-6">
  {getMessage(finalScore)}
</p>

            <button
              onClick={startGame}
              className="bg-red-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-red-700 transition mr-4"
            >
              Play Again
            </button>

            <button
              onClick={() => navigate("/dashboard")}
              className="bg-gray-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-gray-700 transition"
            >
              Back to Dashboard
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default AngryMood;
