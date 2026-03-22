import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const RelaxMood = () => {
  const navigate = useNavigate();

  const [phase, setPhase] = useState("Start");
  const [isRunning, setIsRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [circleSize, setCircleSize] = useState(150);
  const [finished, setFinished] = useState(false);

  const startSession = () => {
    setIsRunning(true);
    setFinished(false);
    setSecondsLeft(60);
  };

  // Main breathing cycle
  useEffect(() => {
    if (!isRunning) return;

    let interval;

    const breathingCycle = () => {
      setPhase("Breathe In");
      setCircleSize(250);

      setTimeout(() => {
        setPhase("Hold");

        setTimeout(() => {
          setPhase("Breathe Out");
          setCircleSize(150);
        }, 4000);
      }, 4000);
    };

    breathingCycle();
    interval = setInterval(breathingCycle, 14000);

    return () => clearInterval(interval);
  }, [isRunning]);

  // Countdown Timer
  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsRunning(false);
          setFinished(true);
          setPhase("Session Complete");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  return (
    
    <div className="min-h-screen bg-red-50">

<div className="bg-blue-500 text-white py-4 px-6 flex justify-between items-center shadow-md">
        <h1 className="text-xl font-bold">Calm Mode</h1>
        <button
          onClick={() => navigate("/relax")}
          className="bg-white text-indigo-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200"
        >
          Back
        </button>
      </div>
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-r from-blue-400 to-teal-300 text-white p-6">
      
      
      <h1 className="text-3xl font-bold mb-6">😌 Relax & Breathe</h1>
      

      {!isRunning && !finished && (
        <button
          onClick={startSession}
          className="bg-white text-blue-600 px-6 py-3 rounded-xl shadow-lg font-semibold"
        >
          Start Breathing Session
        </button>
      )}

      {isRunning && (
        <>
          <div
            className="rounded-full bg-white bg-opacity-40 transition-all duration-4000 ease-in-out flex items-center justify-center shadow-2xl"
            style={{
              width: circleSize,
              height: circleSize,
            }}
          >
            <span className="text-xl font-semibold text-blue-900">
              {phase}
            </span>
          </div>

          <p className="mt-6 text-lg">
            ⏳ Time Remaining: {secondsLeft}s
          </p>
        </>
      )}

      {finished && (
        <div className="bg-white text-blue-900 p-8 rounded-xl shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-4">
            🌿 You are calmer now 💙
          </h2>

          <p className="mb-6">
            Your breathing slowed down.  
            Your mind is more relaxed.
          </p>

          <button
            onClick={startSession}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg mr-4"
          >
            Do Again
          </button>

          <button
            onClick={() => navigate("/relax")}
            className="bg-gray-500 text-white px-6 py-3 rounded-lg"
          >
            Back
          </button>
        </div>
      )}
    </div>
    </div>
  );
};

export default RelaxMood;
