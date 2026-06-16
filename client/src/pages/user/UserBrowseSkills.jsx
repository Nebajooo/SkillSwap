import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import LoadingSpinner from "../../components/LoadingSpinner";

const UserBrowseSkills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchSkills();
  }, [filter]);

  const fetchSkills = async () => {
    setLoading(true);
    try {
      let url = "/skills";
      if (filter !== "all") {
        url += `?type=${filter}`;
      }
      const response = await api.get(url);
      setSkills(response.data.data || []);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Browse Skills</h1>
        <Link
          to="/user/create-skill"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          + Post Skill
        </Link>
      </div>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded ${filter === "all" ? "bg-blue-600 text-white" : "bg-gray-200"}`}
        >
          All
        </button>
        <button
          onClick={() => setFilter("offer")}
          className={`px-4 py-2 rounded ${filter === "offer" ? "bg-green-600 text-white" : "bg-gray-200"}`}
        >
          Offering
        </button>
        <button
          onClick={() => setFilter("request")}
          className={`px-4 py-2 rounded ${filter === "request" ? "bg-orange-600 text-white" : "bg-gray-200"}`}
        >
          Requesting
        </button>
      </div>

      {skills.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-500">No skills found.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div key={skill._id} className="bg-white rounded-lg shadow-md p-6">
              <span
                className={`px-2 py-1 rounded text-xs ${skill.type === "offer" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}
              >
                {skill.type === "offer" ? "📤 Offering" : "📥 Requesting"}
              </span>
              <h3 className="text-xl font-semibold mt-2">{skill.title}</h3>
              <p className="text-gray-600 mt-2">
                {skill.description.substring(0, 100)}...
              </p>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-sm text-gray-500">
                  By: {skill.user?.name}
                </span>
                <Link to={`/user/skill/${skill._id}`} className="text-blue-600">
                  View →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserBrowseSkills;
