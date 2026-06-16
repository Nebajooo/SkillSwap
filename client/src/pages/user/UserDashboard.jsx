import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const UserDashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}! 👋
          </h1>
          <p className="text-gray-600 mt-2">Manage your skills and swaps</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link
                to="/user/browse"
                className="block w-full text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                🔍 Browse Skills
              </Link>
              <Link
                to="/user/create-skill"
                className="block w-full text-center bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
              >
                📤 Post a Skill
              </Link>
              <Link
                to="/user/my-swaps"
                className="block w-full text-center bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
              >
                🔄 My Swaps
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">Profile Info</h2>
            <div className="space-y-2">
              <p>
                <span className="font-semibold">Name:</span> {user?.name}
              </p>
              <p>
                <span className="font-semibold">Email:</span> {user?.email}
              </p>
              <p>
                <span className="font-semibold">Role:</span> {user?.role}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
