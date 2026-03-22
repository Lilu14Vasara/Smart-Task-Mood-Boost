import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState(null);
  const [clickScore, setClickScore] = useState(0);
  const [randomNumber, setRandomNumber] = useState(
    Math.floor(Math.random() * 10)
  );


      {/* ================= HEADER ================= */}

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    due_date: "",
  });

  const token = localStorage.getItem("token");

  // ================= FETCH TASKS =================
  const fetchTasks = async () => {
    const res = await fetch("http://localhost:5000/api/tasks", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ================= FILTER LOGIC =================
  const filteredTasks =
    filter === "All"
      ? tasks
      : tasks.filter((task) => task.status === filter);

  // ================= STATUS COLOR =================
  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "In Progress":
        return "bg-blue-100 text-blue-700";
      case "Completed":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // ================= HANDLE INPUT =================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ================= CREATE TASK =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
    });

    setFormData({
      title: "",
      description: "",
      priority: "Medium",
      status: "Pending",
      due_date: "",
    });

    fetchTasks();
  };

  // ================= DELETE =================
  const deleteTask = async (id) => {
    await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    fetchTasks();
  };

  // ================= UPDATE STATUS =================
  const updateStatus = async (id, newStatus) => {
    await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: newStatus }),
    });

    fetchTasks();
  };

  // ================= LOGOUT =================
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  // Angry Game → Click Counter
  const handleClickGame = () => {
    setClickScore(clickScore + 1);
  };

  // Mind Game → Guess Number
  const guessNumber = () => {
    const guess = prompt("Guess number between 0-9");
    if (Number(guess) === randomNumber) {
      alert("Correct! 🎉");
      setRandomNumber(Math.floor(Math.random() * 10));
    } else {
      alert("Wrong! Try again.");
    }
  };
  const getStatusMessage = (status) => {
    switch (status) {
      case "Completed":
        return "🎉 Great job! You completed this task. Keep winning!";
      case "Pending":
        return "💡 This task is waiting for you. Small step today!";
      case "In Progress":
        return "🚀 You're doing great. Stay focused and finish strong!";
      default:
        return "";
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-100 via-purple-100 to-blue-100 pb-16">
  
      {/* PAGE TITLE */}
      <div className="text-center py-10">
        <h1 className="text-4xl font-extrabold text-indigo-700">
          MoodTask Dashboard
        </h1>
        <p className="text-gray-600 mt-2">
          Manage your tasks & balance your mood 💫
        </p>
      </div>
  
      <div className="max-w-6xl mx-auto px-4">
  
        {/* ================= MOOD SECTION ================= */}
        <div className="backdrop-blur-lg bg-white/70 p-8 rounded-3xl shadow-lg mb-10">
          <h2 className="text-2xl font-bold text-center mb-6">
            How are you feeling today?
          </h2>
  
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { mood: "Angry", emoji: "😡", color: "bg-red-500" },
              { mood: "Sad", emoji: "😔", color: "bg-blue-500" },
              { mood: "Calm", emoji: "😌", color: "bg-green-500" },
              { mood: "MindGame", emoji: "🧠", color: "bg-purple-500" },
            ].map((item) => (
              <div
                key={item.mood}
                onClick={() => setSelectedMood(item.mood)}
                className={`cursor-pointer p-6 rounded-3xl text-center font-semibold transition-all duration-300 hover:scale-105 shadow-md ${
                  selectedMood === item.mood
                    ? `${item.color} text-white`
                    : "bg-white"
                }`}
              >
                <div className="text-4xl mb-2">{item.emoji}</div>
                {item.mood}
              </div>
            ))}
          </div>
        </div>
  
        {/* ================= GAME AREA ================= */}
        {selectedMood && (
          <div className="bg-white p-8 rounded-3xl shadow-lg mb-10 text-center">
            {selectedMood === "Angry" && (
              <>
                <h3 className="text-2xl font-bold mb-4">😡 Stress Release</h3>
                <button
                  onClick={() => navigate("/mood/angry")}
                  className="bg-red-500 text-white px-8 py-3 rounded-full hover:scale-105 transition"
                >
                  Smash Now
                </button>
              </>
            )}
  
            {selectedMood === "MindGame" && (
              <>
                <h3 className="text-2xl font-bold mb-4">🧠 Mind Game</h3>
                <button
                  onClick={() => navigate("/mind-game")}
                  className="bg-purple-500 text-white px-8 py-3 rounded-full hover:scale-105 transition"
                >
                  Start Playing
                </button>
              </>
            )}
  
            {selectedMood === "Sad" && (
              <button
                onClick={() => navigate("/mood/sad")}
                className="bg-blue-500 text-white px-8 py-3 rounded-full hover:scale-105 transition"
              >
                Open Safe Space
              </button>
            )}
  
            {selectedMood === "Calm" && (
              <button
                onClick={() => navigate("/relax")}
                className="bg-green-500 text-white px-8 py-3 rounded-full hover:scale-105 transition"
              >
                Relax & Breathe
              </button>
            )}
          </div>
        )}
  
        {/* ================= CREATE TASK ================= */}
        <div className="bg-white p-8 rounded-3xl shadow-lg mb-10">
          <h3 className="text-2xl font-bold mb-6">Create New Task</h3>
  
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
  
            <input
              type="text"
              name="title"
              placeholder="Task Title"
              value={formData.title}
              onChange={handleChange}
              required
              className="border p-3 rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
            />
  
            <input
              type="date"
              name="due_date"
              value={formData.due_date}
              onChange={handleChange}
              className="border p-3 rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none"
            />
  
            <textarea
              name="description"
              placeholder="Task Description"
              value={formData.description}
              onChange={handleChange}
              className="border p-3 rounded-xl md:col-span-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            />
  
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="border p-3 rounded-xl"
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
  
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="border p-3 rounded-xl"
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
  
            <button
              type="submit"
              className="bg-indigo-600 text-white py-3 rounded-full md:col-span-2 hover:scale-105 transition"
            >
              Add Task
            </button>
          </form>
        </div>
  
        {/* ================= FILTER ================= */}
        <div className="flex gap-4 mb-8 flex-wrap justify-center">
          {["All", "Pending", "In Progress", "Completed"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-5 py-2 rounded-full font-semibold transition ${
                filter === status
                  ? "bg-indigo-600 text-white shadow-md"
                  : "bg-white border hover:bg-indigo-100"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
  
        {/* ================= TASK LIST ================= */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className="bg-white p-6 rounded-3xl shadow-md hover:shadow-xl transition"
            >
              <h4 className="text-xl font-bold">{task.title}</h4>
              <p className="text-gray-600 mt-2">{task.description}</p>
  
              <div className="flex justify-between mt-4">
                <span className="font-semibold">
                  Priority: {task.priority}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                    task.status
                  )}`}
                >
                  {task.status}
                </span>
              </div>
  
              <p className="mt-3 text-sm font-medium text-indigo-600">
                {getStatusMessage(task.status)}
              </p>
  
              <select
                value={task.status}
                onChange={(e) => updateStatus(task.id, e.target.value)}
                className="mt-4 border px-3 py-2 rounded-xl w-full"
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
  
              <button
                onClick={() => deleteTask(task.id)}
                className="mt-3 bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600 transition w-full"
              >
                Delete Task
              </button>
            </div>
          ))}
        </div>
  
      </div>
    </div>
  );
  
}

export default Dashboard;
