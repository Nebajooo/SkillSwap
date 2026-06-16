import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { FiPlusCircle, FiList, FiUsers, FiCheckCircle } from "react-icons/fi";
import { skillService } from "../services/skillService";
import { swapService } from "../services/swapService";
import LoadingSpinner from "../components/layout/LoadingSpinner";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [userSkills, setUserSkills] = useState([]);
  const [recentSwaps, setRecentSwaps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const skills = await skillService.getSkillsByUser(user._id);
      const swaps = await swapService.getUserSwaps();
      setUserSkills(skills.data || []);
      setRecentSwaps(swaps.data || []);
    } catch (error) {
      console.error("Error fetching user data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const stats = [
    {
      label: "Skills Posted",
      value: userSkills.length,
      icon: FiList,
      color: "bg-blue-500",
    },
    {
      label: "Swaps Completed",
      value: user.completedSwaps || 0,
      icon: FiCheckCircle,
      color: "bg-green-500",
    },
    {
      label: "Reputation",
      value: user.reputation?.toFixed(1) || "0.0",
      icon: FiUsers,
      color: "bg-purple-500",
    },
  ];

  return (
    <div>
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, {user?.name}! 👋
        </h1>
        <p className="text-gray-600">
          Here's what's happening with your skill swaps
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="card flex items-center space-x-4">
            <div className={`${stat.color} p-3 rounded-lg text-white`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-gray-600 text-sm">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Your Skills */}
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Your Skills</h2>
            <Link
              to="/create-skill"
              className="text-primary-600 hover:text-primary-700 flex items-center gap-1"
            >
              <FiPlusCircle size={16} /> Post New
            </Link>
          </div>

          {userSkills.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              You haven't posted any skills yet.
              <Link to="/create-skill" className="text-primary-600 block mt-2">
                Post your first skill →
              </Link>
            </p>
          ) : (
            <div className="space-y-3">
              {userSkills.slice(0, 5).map((skill) => (
                <div key={skill._id} className="border-b pb-3 last:border-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold">{skill.title}</h3>
                      <p className="text-sm text-gray-600">{skill.category}</p>
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded ${skill.type === "offer" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}
                    >
                      {skill.type === "offer" ? "Offering" : "Requesting"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Swaps */}
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Recent Swaps</h2>
            <Link
              to="/my-swaps"
              className="text-primary-600 hover:text-primary-700"
            >
              View All →
            </Link>
          </div>

          {recentSwaps.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No swaps yet. Browse skills to start swapping!
            </p>
          ) : (
            <div className="space-y-3">
              {recentSwaps.slice(0, 5).map((swap) => (
                <div key={swap._id} className="border-b pb-3 last:border-0">
                  <p className="text-sm">
                    {swap.requester.name} wants to swap with{" "}
                    {swap.receiver.name}
                  </p>
                  <span
                    className={`text-xs px-2 py-1 rounded mt-1 inline-block ${swap.status === "pending" ? "bg-yellow-100 text-yellow-700" : swap.status === "accepted" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}
                  >
                    {swap.status.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
