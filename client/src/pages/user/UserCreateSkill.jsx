import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import toast from "react-hot-toast";

const UserCreateSkill = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    category: "Programming",
    description: "",
    type: "offer",
    deliveryMethod: "online",
  });
  const [loading, setLoading] = useState(false);

  const categories = [
    "Programming",
    "Design",
    "Language",
    "Music",
    "Cooking",
    "Marketing",
    "Writing",
    "Photography",
    "Fitness",
    "Other",
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/skills", formData);
      toast.success("Skill posted successfully!");
      navigate("/user/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to post skill");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold mb-6">Post a New Skill</h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-2">Skill Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-lg"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block mb-2">Type *</label>
              <select
                value={formData.type}
                onChange={(e) =>
                  setFormData({ ...formData, type: e.target.value })
                }
                className="w-full px-3 py-2 border rounded-lg"
              >
                <option value="offer">I want to OFFER this skill</option>
                <option value="request">I want to REQUEST this skill</option>
              </select>
            </div>
            <div>
              <label className="block mb-2">Category *</label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="w-full px-3 py-2 border rounded-lg"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label className="block mb-2">Delivery Method *</label>
            <select
              value={formData.deliveryMethod}
              onChange={(e) =>
                setFormData({ ...formData, deliveryMethod: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-lg"
            >
              <option value="online">💻 Online Only</option>
              <option value="in-person">📍 In Person Only</option>
              <option value="both">🌍 Both</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="block mb-2">Description *</label>
            <textarea
              rows="6"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-lg"
              required
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex-1 px-4 py-2 border rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 text-white py-2 rounded-lg"
            >
              {loading ? "Posting..." : "Post Skill"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserCreateSkill;
