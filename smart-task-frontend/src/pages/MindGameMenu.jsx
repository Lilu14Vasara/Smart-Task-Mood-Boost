import { useNavigate } from "react-router-dom";

function MindGameMenu() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-100 to-purple-200">

      {/* Header */}
      <div className="bg-indigo-600 text-white py-4 px-6 flex justify-between items-center shadow-md">
        <h1 className="text-xl font-bold">🧠 Mind Game Arena</h1>
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-white text-indigo-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200"
        >
          Back
        </button>
      </div>

      <div className="max-w-5xl mx-auto mt-16 px-4">

        <h2 className="text-3xl font-bold text-center mb-12">
          Choose Your Brain Challenge 🚀
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Guess Number Card */}
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:scale-105 transition transform cursor-pointer"
            onClick={() => navigate("/moood/mind-game")}
          >
            <h3 className="text-2xl font-bold mb-4">🎯 Guess The Number</h3>
            <p className="text-gray-600 mb-6">
              Try to guess the hidden number between 1 and 100.
              Test your logic and thinking speed!
            </p>
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition">
              Play Now
            </button>
          </div>

          {/* Focus Tap Card */}
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:scale-105 transition transform cursor-pointer"
            onClick={() => navigate("/moood/focus-tap")}
          >
            <h3 className="text-2xl font-bold mb-4">🎯 Focus Tap Challenge</h3>
            <p className="text-gray-600 mb-6">
              Click numbers in order as fast as possible.
              Improve your reaction & focus power!
            </p>
            <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition">
              Play Now
            </button>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:scale-105 transition transform cursor-pointer"
            onClick={() => navigate("/mind-game/color")}
          >
            <h3 className="text-2xl font-bold mb-4">🎯Color Reflex Challenge</h3>
            <p className="text-gray-600 mb-6">
            ⚡ Test your reaction speed by clicking the blinking color before time runs out — one wrong move and it’s game over!
            </p>
            <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition">
              Play Now
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

export default MindGameMenu;
