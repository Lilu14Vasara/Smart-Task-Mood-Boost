import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function MindGame() {
  const navigate = useNavigate();

  const [randomNumber, setRandomNumber] = useState(null);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  // Generate random number when game starts
  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    const number = Math.floor(Math.random() * 100) + 1;
    setRandomNumber(number);
    setGuess("");
    setMessage("🤔 Guess a number between 1 and 100");
    setAttempts(0);
    setIsGameOver(false);
  };

  const handleGuess = () => {
    if (!guess) return;

    const userGuess = Number(guess);

    if (userGuess < 1 || userGuess > 100) {
      setMessage("⚠ Please enter number between 1 and 100");
      return;
    }

    setAttempts(prev => prev + 1);

    if (userGuess === randomNumber) {
      setIsGameOver(true);
      setMessage("🎉 Correct! You guessed it!");
    } else if (userGuess < randomNumber) {
      setMessage("📉 Too Small! Try higher.");
    } else {
      setMessage("📈 Too Big! Try lower.");
    }

    setGuess("");
  };

  // ⭐ Star Logic
  const getStars = () => {
    if (attempts <= 5) return "⭐⭐⭐";
    if (attempts <= 7) return "⭐⭐";
    return "⭐";
  };

  // 🎉 Message based on stars
  const getFinalMessage = () => {
    if (attempts <= 5)
      return "🤯 WOWWW! Genius level brain! You nailed it in just few moves!";
    if (attempts <= 7)
      return "👏 Nice thinking! Your mind is sharp!";
    return "🙂 Good try! Keep practicing and you’ll become a master!";
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-100 to-indigo-200">

      {/* Header */}
      <div className="bg-indigo-600 text-white py-4 px-6 flex justify-between items-center shadow-md">
        <h1 className="text-xl font-bold">🧠 Mind Game - Guess The Number</h1>
        <button
          onClick={() => navigate("/mind-game")}
          className="bg-white text-indigo-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200"
        >
          Back
        </button>
      </div>

      <div className="flex items-center justify-center mt-12 px-4">
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md text-center">

          {!isGameOver ? (
            <>
              <p className="text-lg font-semibold mb-6">{message}</p>

              <input
                type="number"
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                className="border p-3 rounded-lg w-full mb-4 text-center text-lg"
                placeholder="Enter your guess"
              />

              <button
                onClick={handleGuess}
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg w-full hover:bg-indigo-700 transition"
              >
                Submit Guess
              </button>

              <p className="mt-4 text-gray-600">
                Attempts: {attempts}
              </p>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-bold mb-4">
                🎯 You guessed it in {attempts} attempts!
              </h2>

              <div className="text-4xl mb-4">
                {getStars()}
              </div>

              <p className="text-lg font-semibold mb-6">
                {getFinalMessage()}
              </p>

              <button
                onClick={startNewGame}
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg w-full hover:bg-indigo-700 transition mb-3"
              >
                Play Again
              </button>

              <button
                onClick={() => navigate("/mind-game")}
                className="bg-gray-600 text-white px-6 py-3 rounded-lg w-full hover:bg-gray-700 transition"
              >
                Back to Dashboard
              </button>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default MindGame;
