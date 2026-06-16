import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (window.location.pathname.includes("/admin")) return null;

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          🔄 SkillSwap
        </Link>

        <div className="space-x-4">
          {!user ? (
            <>
              <Link to="/" className="hover:text-blue-200">
                Home
              </Link>
              <Link to="/login" className="hover:text-blue-200">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-white text-blue-600 px-4 py-2 rounded"
              >
                Sign Up
              </Link>
            </>
          ) : user.role === "user" ? (
            <>
              <Link to="/user/browse" className="hover:text-blue-200">
                Browse
              </Link>
              <Link to="/user/dashboard" className="hover:text-blue-200">
                Dashboard
              </Link>
              <Link to="/user/create-skill" className="hover:text-blue-200">
                Post Skill
              </Link>
              <Link to="/user/my-swaps" className="hover:text-blue-200">
                My Swaps
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-500 px-3 py-1 rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <span>Admin: {user.name}</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 px-3 py-1 rounded"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
