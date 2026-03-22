import React from "react";

function About() {
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-100 via-purple-100 to-blue-100 text-gray-800 flex flex-col">

      {/* HERO / INTRO */}
      <div className="text-center py-16 px-6 md:px-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-indigo-700">
          About <span className="text-purple-500">MoodTask</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-700">
          MoodTask is a smart and secure task management platform designed to 
          help you organize your day, track progress, and balance your emotional well-being.
          Manage your tasks efficiently while exploring mood-based activities and exercises
          to reduce stress and improve focus.
        </p>
      </div>

      {/* FEATURES SECTION */}
      <div className="max-w-6xl mx-auto py-12 px-6 grid md:grid-cols-3 gap-8">

        {/* Secure Task Management */}
        <div className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-xl transition duration-300 text-center">
          <div className="text-5xl mb-4">🔐</div>
          <h3 className="text-xl font-bold mb-2">Secure & Private</h3>
          <p className="text-gray-600 text-sm md:text-base">
            JWT-based authentication ensures your tasks and personal data
            remain private and secure at all times.
          </p>
        </div>

        {/* Mood Support */}
        <div className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-xl transition duration-300 text-center">
          <div className="text-5xl mb-4">😌</div>
          <h3 className="text-xl font-bold mb-2">Mood-Based Guidance</h3>
          <p className="text-gray-600 text-sm md:text-base">
            Explore calming exercises, stress relief games, and reflective activities
            based on your current mood.
          </p>
        </div>

        {/* Productivity */}
        <div className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-xl transition duration-300 text-center">
          <div className="text-5xl mb-4">📋</div>
          <h3 className="text-xl font-bold mb-2">Organize & Prioritize</h3>
          <p className="text-gray-600 text-sm md:text-base">
            Plan your day, set priorities, and track progress with due dates and
            status updates to stay productive and focused.
          </p>
        </div>

      </div>

      {/* CALL TO ACTION */}
      <div className="text-center py-12 px-6">
        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-indigo-700">
          Ready to Boost Your Productivity and Mood?
        </h2>
        <p className="text-gray-700 mb-6">
          Join MoodTask today and experience task management with a mindful touch.
        </p>
        <a
          href="/signup"
          className="bg-purple-500 text-white px-6 py-3 rounded-full shadow-lg hover:scale-105 transition duration-300 inline-block"
        >
          Get Started
        </a>
      </div>

     
    </div>
  );
}

export default About;
