import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { skillService } from "../services/skillService";
import toast from "react-hot-toast";

const CreateSkill = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    category: "Programming",
    description: "",
    type: "offer",
    deliveryMethod: "online",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await skillService.createSkill(formData);
      toast.success("Skill posted successfully!");
      navigate("/browse");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to post skill");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card">
        <h1 className="text-2xl font-bold mb-6">Post a Skill</h1>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Skill Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g., React Development, Spanish Lessons"
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 mb-2">Type *</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="input-field"
              >
                <option value="offer">I want to offer this skill</option>
                <option value="request">I want to learn this skill</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="input-field"
              >
                <option>Programming</option>
                <option>Design</option>
                <option>Language</option>
                <option>Music</option>
                <option>Cooking</option>
                <option>Marketing</option>
                <option>Writing</option>
                <option>Photography</option>
                <option>Fitness</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">
              Delivery Method *
            </label>
            <select
              name="deliveryMethod"
              value={formData.deliveryMethod}
              onChange={handleChange}
              className="input-field"
            >
              <option value="online">Online Only</option>
              <option value="in-person">In Person Only</option>
              <option value="both">Both Online & In Person</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 mb-2">Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="6"
              className="input-field"
              placeholder="Describe your skill, what you can teach/learn, your experience level, etc."
              required
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex-1 disabled:opacity-50"
            >
              {loading ? "Posting..." : "Post Skill"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateSkill;
