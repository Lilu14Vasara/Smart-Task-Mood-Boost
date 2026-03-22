import React from "react";
import { useNavigate } from "react-router-dom";

const RelaxOptions = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-r from-blue-300 to-purple-300 p-6">
      
      <h1 className="text-4xl font-bold text-white mb-10">
        😌 Relax Mode
      </h1>

      <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
        
        {/* Breathing Card */}
        <div
          onClick={() => navigate("/mood/relax")}
          className="bg-white rounded-2xl shadow-xl p-8 cursor-pointer transform hover:scale-105 transition duration-300"
        >
          <h2 className="text-2xl font-bold text-blue-600 mb-4">
            🌿 Breathing Calm
          </h2>

          <p className="text-gray-600">
            Follow the breathing circle to relax your mind and slow your heartbeat.
            Perfect for stress relief.
          </p>
        </div>

        {/* Peace Game Card */}
        <div
          onClick={() => navigate("/mood/peace")}
          className="bg-white rounded-2xl shadow-xl p-8 cursor-pointer transform hover:scale-105 transition duration-300"
        >
          <h2 className="text-2xl font-bold text-purple-600 mb-4">
            🌸 Peace Catch Game
          </h2>

          <p className="text-gray-600">
            Gently click floating calm bubbles and collect peaceful moments.
            A soft and soothing experience.
          </p>
        </div>

      </div>

      {/* Back Button */}
      <button
        onClick={() => navigate("/dashboard")}
        className="mt-10 bg-gray-700 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
      >
        ⬅ Back to Home
      </button>
    </div>
  );
};

export default RelaxOptions;
