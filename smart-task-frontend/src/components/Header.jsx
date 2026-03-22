import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="bg-linear-to-r from-indigo-600 via-purple-600 to-blue-600 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* LOGO */}
        <h1 className="text-2xl font-extrabold text-white tracking-wide">
          Smart<span className="text-yellow-300">Task</span>
        </h1>

        {/* NAVIGATION */}
        <nav className="flex items-center gap-6 text-white font-medium">

          <Link
            to="/"
            className="hover:text-yellow-300 transition duration-300"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="hover:text-yellow-300 transition duration-300"
          >
            About
          </Link>

          {token ? (
            <>
              <Link
                to="/dashboard"
                className="hover:text-yellow-300 transition duration-300"
              >
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="bg-red-500 px-4 py-2 rounded-full hover:bg-red-600 transition duration-300 shadow-md"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hover:text-yellow-300 transition duration-300"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="bg-white text-indigo-600 px-5 py-2 rounded-full font-semibold hover:scale-105 transition duration-300 shadow-md"
              >
                Signup
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
