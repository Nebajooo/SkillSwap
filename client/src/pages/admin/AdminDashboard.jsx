import React, { useState, useEffect } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";
import {
  FiUsers,
  FiBookOpen,
  FiRepeat,
  FiCheckCircle,
  FiClock,
  FiTrendingUp,
  FiUserPlus,
  FiActivity,
  FiTrash2,
  FiEdit2,
  FiEye,
} from "react-icons/fi";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [skills, setSkills] = useState([]);
  const [swaps, setSwaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === "dashboard") {
        const statsRes = await api.get("/admin/stats");
        setStats(statsRes.data.data);
      } else if (activeTab === "users") {
        const usersRes = await api.get("/admin/users");
        setUsers(usersRes.data.data);
      } else if (activeTab === "skills") {
        const skillsRes = await api.get("/admin/skills");
        setSkills(skillsRes.data.data);
      } else if (activeTab === "swaps") {
        const swapsRes = await api.get("/admin/swaps");
        setSwaps(swapsRes.data.data);
      }
    } catch (error) {
      toast.error("Failed to fetch data");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (
      window.confirm(
        "Are you sure you want to delete this user? This will also delete their skills and swaps.",
      )
    ) {
      try {
        await api.delete(`/admin/users/${userId}`);
        toast.success("User deleted successfully");
        fetchData();
      } catch (error) {
        toast.error("Failed to delete user");
      }
    }
  };

  const handleUpdateUserRole = async (userId, newRole) => {
    try {
      await api.put(`/admin/users/${userId}`, { role: newRole });
      toast.success("User role updated");
      fetchData();
    } catch (error) {
      toast.error("Failed to update role");
    }
  };

  const handleDeleteSkill = async (skillId) => {
    if (window.confirm("Are you sure you want to delete this skill?")) {
      try {
        await api.delete(`/admin/skills/${skillId}`);
        toast.success("Skill deleted successfully");
        fetchData();
      } catch (error) {
        toast.error("Failed to delete skill");
      }
    }
  };

  const handleUpdateSkillStatus = async (skillId, status) => {
    try {
      await api.put(`/admin/skills/${skillId}`, { status });
      toast.success(`Skill ${status}`);
      fetchData();
    } catch (error) {
      toast.error("Failed to update skill");
    }
  };

  const statCards = stats
    ? [
        {
          label: "Total Users",
          value: stats.totalUsers,
          icon: FiUsers,
          color: "bg-blue-500",
        },
        {
          label: "Total Skills",
          value: stats.totalSkills,
          icon: FiBookOpen,
          color: "bg-green-500",
        },
        {
          label: "Total Swaps",
          value: stats.totalSwaps,
          icon: FiRepeat,
          color: "bg-purple-500",
        },
        {
          label: "Completed Swaps",
          value: stats.completedSwaps,
          icon: FiCheckCircle,
          color: "bg-emerald-500",
        },
        {
          label: "Pending Swaps",
          value: stats.pendingSwaps,
          icon: FiClock,
          color: "bg-yellow-500",
        },
        {
          label: "Active Skills",
          value: stats.activeSkills,
          icon: FiActivity,
          color: "bg-indigo-500",
        },
        {
          label: "New Users (7d)",
          value: stats.newUsers,
          icon: FiUserPlus,
          color: "bg-pink-500",
        },
      ]
    : [];

  if (loading && !stats) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading admin panel...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Admin Header */}
      <div className="bg-red-700 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold">🛡️ Admin Control Panel</h1>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="container mx-auto px-4">
          <div className="flex space-x-2 overflow-x-auto">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`px-4 py-3 font-medium transition ${activeTab === "dashboard" ? "bg-red-600 text-white" : "text-gray-400 hover:text-white"}`}
            >
              📊 Dashboard
            </button>
            <button
              onClick={() => setActiveTab("users")}
              className={`px-4 py-3 font-medium transition ${activeTab === "users" ? "bg-red-600 text-white" : "text-gray-400 hover:text-white"}`}
            >
              👥 Users
            </button>
            <button
              onClick={() => setActiveTab("skills")}
              className={`px-4 py-3 font-medium transition ${activeTab === "skills" ? "bg-red-600 text-white" : "text-gray-400 hover:text-white"}`}
            >
              📚 Skills
            </button>
            <button
              onClick={() => setActiveTab("swaps")}
              className={`px-4 py-3 font-medium transition ${activeTab === "swaps" ? "bg-red-600 text-white" : "text-gray-400 hover:text-white"}`}
            >
              🔄 Swaps
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="container mx-auto px-4 py-8">
        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">
              Platform Statistics
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {statCards.map((stat, index) => (
                <div key={index} className="bg-gray-800 rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`${stat.color} p-3 rounded-lg`}>
                      <stat.icon className="text-white" size={24} />
                    </div>
                    <span className="text-3xl font-bold text-white">
                      {stat.value}
                    </span>
                  </div>
                  <p className="text-gray-400">{stat.label}</p>
                </div>
              ))}
            </div>

            {stats?.skillsByCategory && stats.skillsByCategory.length > 0 && (
              <div className="bg-gray-800 rounded-lg p-6">
                <h3 className="text-xl font-bold text-white mb-4">
                  Skills by Category
                </h3>
                <div className="space-y-3">
                  {stats.skillsByCategory.map((cat, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between items-center"
                    >
                      <span className="text-gray-300">{cat._id}</span>
                      <div className="flex-1 mx-4">
                        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-red-500 rounded-full"
                            style={{
                              width: `${(cat.count / stats.totalSkills) * 100}%`,
                            }}
                          ></div>
                        </div>
                      </div>
                      <span className="text-white font-semibold">
                        {cat.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">User Management</h2>
              <span className="text-gray-400">Total: {users.length} users</span>
            </div>

            <div className="bg-gray-800 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left text-white">Name</th>
                    <th className="px-4 py-3 text-left text-white">Email</th>
                    <th className="px-4 py-3 text-left text-white">Role</th>
                    <th className="px-4 py-3 text-left text-white">Joined</th>
                    <th className="px-4 py-3 text-left text-white">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr
                      key={user._id}
                      className="border-b border-gray-700 hover:bg-gray-700"
                    >
                      <td className="px-4 py-3 text-white">{user.name}</td>
                      <td className="px-4 py-3 text-gray-300">{user.email}</td>
                      <td className="px-4 py-3">
                        <select
                          value={user.role}
                          onChange={(e) =>
                            handleUpdateUserRole(user._id, e.target.value)
                          }
                          className="bg-gray-600 text-white px-2 py-1 rounded text-sm"
                        >
                          <option value="user">User</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                      <td className="px-4 py-3 text-gray-300">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleDeleteUser(user._id)}
                          className="text-red-400 hover:text-red-300 ml-2"
                          title="Delete user"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Skills Tab */}
        {activeTab === "skills" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">
                Skill Management
              </h2>
              <span className="text-gray-400">
                Total: {skills.length} skills
              </span>
            </div>

            <div className="bg-gray-800 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left text-white">Title</th>
                    <th className="px-4 py-3 text-left text-white">User</th>
                    <th className="px-4 py-3 text-left text-white">Type</th>
                    <th className="px-4 py-3 text-left text-white">Status</th>
                    <th className="px-4 py-3 text-left text-white">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {skills.map((skill) => (
                    <tr
                      key={skill._id}
                      className="border-b border-gray-700 hover:bg-gray-700"
                    >
                      <td className="px-4 py-3 text-white">{skill.title}</td>
                      <td className="px-4 py-3 text-gray-300">
                        {skill.user?.name || "Unknown"}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 rounded text-xs ${skill.type === "offer" ? "bg-green-900 text-green-300" : "bg-blue-900 text-blue-300"}`}
                        >
                          {skill.type}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={skill.status}
                          onChange={(e) =>
                            handleUpdateSkillStatus(skill._id, e.target.value)
                          }
                          className="bg-gray-600 text-white px-2 py-1 rounded text-sm"
                        >
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => handleDeleteSkill(skill._id)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Swaps Tab */}
        {activeTab === "swaps" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Swap Management</h2>
              <span className="text-gray-400">Total: {swaps.length} swaps</span>
            </div>

            <div className="bg-gray-800 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left text-white">
                      Requester
                    </th>
                    <th className="px-4 py-3 text-left text-white">Receiver</th>
                    <th className="px-4 py-3 text-left text-white">Status</th>
                    <th className="px-4 py-3 text-left text-white">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {swaps.map((swap) => (
                    <tr
                      key={swap._id}
                      className="border-b border-gray-700 hover:bg-gray-700"
                    >
                      <td className="px-4 py-3 text-white">
                        {swap.requester?.name || "Unknown"}
                      </td>
                      <td className="px-4 py-3 text-white">
                        {swap.receiver?.name || "Unknown"}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 rounded text-xs ${
                            swap.status === "completed"
                              ? "bg-green-900 text-green-300"
                              : swap.status === "pending"
                                ? "bg-yellow-900 text-yellow-300"
                                : "bg-red-900 text-red-300"
                          }`}
                        >
                          {swap.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-300">
                        {new Date(swap.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
