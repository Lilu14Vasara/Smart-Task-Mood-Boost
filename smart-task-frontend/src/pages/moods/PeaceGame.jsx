import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const steps = [
  { label: "👀 Name 5 things you can see around you" },
  { label: "✋ Name 4 things you can touch" },
  { label: "👂 Name 3 things you can hear" },
  { label: "👃 Name 2 things you can smell" },
  { label: "❤️ Name 1 thing you are grateful for" }
];

const PeaceGame = () => {
  const navigate = useNavigate();

  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [input, setInput] = useState("");
  const [finished, setFinished] = useState(false);

  const handleNext = () => {
    if (input.trim() === "") return;

    const newAnswers = [...answers, input];
    setAnswers(newAnswers);
    setInput("");

    if (stepIndex < steps.length - 1) {
      setStepIndex(stepIndex + 1);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setStepIndex(0);
    setAnswers([]);
    setInput("");
    setFinished(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-r from-blue-200 to-green-200 p-6">
      <h1 className="text-3xl font-bold text-gray-700 mb-6">
        🌿 Grounding Exercise
      </h1>

      {!finished ? (
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-xl text-center">
          <h2 className="text-xl font-semibold mb-6">
            {steps[stepIndex].label}
          </h2>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type here..."
            className="w-full p-3 border rounded-lg mb-4"
          />

          <button
            onClick={handleNext}
            className="bg-green-500 text-white px-6 py-2 rounded-lg"
          >
            Next
          </button>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-xl">
          <h2 className="text-2xl font-bold text-green-600 mb-4">
            🌸 You are grounded now
          </h2>

          <p className="mb-6 text-gray-600">
            You shifted your focus to the present moment.
            Your mind is calmer and more stable.
          </p>

          <button
            onClick={restart}
            className="bg-green-500 text-white px-6 py-2 rounded-lg mr-4"
          >
            Do Again
          </button>

          <button
            onClick={() => navigate("/relax")}
            className="bg-gray-500 text-white px-6 py-2 rounded-lg"
          >
            Back
          </button>
        </div>
      )}
    </div>
  );
};



export default PeaceGame;
