import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-500 via-purple-500 to-blue-500 text-white rounded-t-[30px]">

      {/* HERO SECTION */}
      <div className="flex flex-col items-center justify-center text-center px-4 py-8 md:py-7 rounded-t-[60px]">

        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4 md:mb-6">
          Balance Your <span className="text-yellow-300">Mood</span> <br />
          Boost Your <span className="text-green-300">Productivity</span>
        </h1>

        <p className="max-w-xl text-base md:text-lg text-gray-100 mb-8 md:mb-10">
          A smart emotional task manager that helps you track tasks,
          manage stress, improve focus, and stay mentally balanced —
          all in one powerful platform.
        </p>

        <div className="flex gap-4 md:gap-6 flex-wrap justify-center">
          <Link
            to="/signup"
            className="bg-white text-indigo-600 font-semibold px-6 md:px-8 py-3 md:py-4 rounded-full shadow-lg hover:scale-105 transition duration-300"
          >
            🚀 Get Started
          </Link>

          <Link
            to="/login"
            className="border-2 border-white px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-white hover:text-indigo-600 transition duration-300"
          >
            🔐 Login
          </Link>
        </div>
      </div>

      {/* FEATURES SECTION */}
      <div className="bg-white text-gray-800 py-16 px-6 rounded-t-[60px]">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Why Choose Our Platform?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {/* Task Management */}
          <div className="bg-gray-50 p-6 md:p-8 rounded-3xl shadow-md hover:shadow-xl transition duration-300">
            <div className="text-4xl mb-4">📋</div>
            <h3 className="text-xl font-bold mb-2">
              Smart Task Management
            </h3>
            <p className="text-gray-600 text-sm md:text-base">
              Organize, prioritize, and track your daily tasks efficiently
              with real-time updates and progress tracking.
            </p>
          </div>

          {/* Mood Support */}
          <div className="bg-gray-50 p-6 md:p-8 rounded-3xl shadow-md hover:shadow-xl transition duration-300">
            <div className="text-4xl mb-4">😌</div>
            <h3 className="text-xl font-bold mb-2">
              Mood-Based Activities
            </h3>
            <p className="text-gray-600 text-sm md:text-base">
              Choose your mood and explore calming exercises,
              stress relief games, and focus boosters.
            </p>
          </div>

          {/* Focus & Growth */}
          <div className="bg-gray-50 p-6 md:p-8 rounded-3xl shadow-md hover:shadow-xl transition duration-300">
            <div className="text-4xl mb-4">🧠</div>
            <h3 className="text-xl font-bold mb-2">
              Focus & Mental Balance
            </h3>
            <p className="text-gray-600 text-sm md:text-base">
              Improve concentration, reduce stress, and
              maintain emotional balance while staying productive.
            </p>
          </div>

        </div>
      </div>

      

    </div>
  );
}

export default Home;
