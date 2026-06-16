import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Profile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card">
        <h1 className="text-2xl font-bold mb-6">My Profile</h1>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-500">Name</label>
            <p className="font-medium">{user?.name}</p>
          </div>

          <div>
            <label className="text-sm text-gray-500">Email</label>
            <p className="font-medium">{user?.email}</p>
          </div>

          <div>
            <label className="text-sm text-gray-500">Reputation Score</label>
            <div className="flex items-center">
              <span className="text-yellow-500 text-xl">★</span>
              <span className="font-medium ml-1">
                {user?.reputation?.toFixed(1) || "0.0"}
              </span>
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-500">Completed Swaps</label>
            <p className="font-medium">{user?.completedSwaps || 0}</p>
          </div>

          <div className="pt-4">
            <Link to="/create-skill" className="btn-primary inline-block">
              Post a New Skill
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
