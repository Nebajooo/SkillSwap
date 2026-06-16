import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./pages/user/UserDashboard";
import UserBrowseSkills from "./pages/user/UserBrowseSkills";
import UserCreateSkill from "./pages/user/UserCreateSkill";
import UserSkillDetails from "./pages/user/UserSkillDetails";
import UserMySwaps from "./pages/user/UserMySwaps";
import AdminDashboard from "./pages/admin/AdminDashboard";

const ProtectedRoute = ({ children, allowedRole }) => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) return <Navigate to="/login" />;
  if (allowedRole && user.role !== allowedRole) return <Navigate to="/" />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/user/dashboard"
            element={
              <ProtectedRoute allowedRole="user">
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/browse"
            element={
              <ProtectedRoute allowedRole="user">
                <UserBrowseSkills />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/create-skill"
            element={
              <ProtectedRoute allowedRole="user">
                <UserCreateSkill />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/skill/:id"
            element={
              <ProtectedRoute allowedRole="user">
                <UserSkillDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/my-swaps"
            element={
              <ProtectedRoute allowedRole="user">
                <UserMySwaps />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
        <Toaster position="top-right" />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
