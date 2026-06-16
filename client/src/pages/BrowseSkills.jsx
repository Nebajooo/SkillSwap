import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { skillService } from "../services/skillService";
import { AuthContext } from "../context/AuthContext";
import { FiSearch, FiMonitor, FiFilter, FiX } from "react-icons/fi";
import LoadingSpinner from "../components/layout/LoadingSpinner";

const BrowseSkills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const { user } = useContext(AuthContext);
  const [filters, setFilters] = useState({
    type: "",
    category: "",
    search: "",
  });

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

  useEffect(() => {
    fetchSkills();
  }, [filters]);

  const fetchSkills = async () => {
    setLoading(true);
    try {
      const data = await skillService.getAllSkills(filters);
      setSkills(data.data || []);
    } catch (error) {
      console.error("Error fetching skills:", error);
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setFilters({
      type: "",
      category: "",
      search: "",
    });
  };

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  return (
    <div>
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Browse Skills</h1>
          <p className="text-gray-600 mt-1">Find people to swap skills with</p>
        </div>
        {!user && (
          <Link to="/register" className="btn-primary flex items-center gap-2">
            <span>✨</span>
            Sign Up to Post Skills
          </Link>
        )}
      </div>

      {/* Search Bar */}
      <div className="mb-4">
        <div className="relative">
          <FiSearch className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search by skill title or description..."
            value={filters.search}
            onChange={(e) => handleFilterChange("search", e.target.value)}
            className="input-field pl-10 pr-24"
          />
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="absolute right-2 top-2 px-3 py-1 text-sm bg-gray-100 rounded-md hover:bg-gray-200 flex items-center gap-1"
          >
            <FiFilter size={14} />
            Filters
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="card mb-6 bg-gray-50">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-900">Filters</h3>
            <button
              onClick={() => setShowFilters(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <FiX size={20} />
            </button>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Skill Type
              </label>
              <select
                value={filters.type}
                onChange={(e) => handleFilterChange("type", e.target.value)}
                className="input-field"
              >
                <option value="">All Types</option>
                <option value="offer">Offering (People teaching)</option>
                <option value="request">Requesting (People learning)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange("category", e.target.value)}
                className="input-field"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {(filters.type || filters.category || filters.search) && (
            <div className="mt-4 flex justify-end">
              <button
                onClick={clearFilters}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      )}

      {/* Active Filters Tags */}
      {(filters.type || filters.category) && (
        <div className="flex flex-wrap gap-2 mb-4">
          {filters.type && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded-md text-sm">
              Type: {filters.type === "offer" ? "Offering" : "Requesting"}
              <button
                onClick={() => handleFilterChange("type", "")}
                className="hover:text-blue-900"
              >
                ×
              </button>
            </span>
          )}
          {filters.category && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded-md text-sm">
              Category: {filters.category}
              <button
                onClick={() => handleFilterChange("category", "")}
                className="hover:text-blue-900"
              >
                ×
              </button>
            </span>
          )}
        </div>
      )}

      {/* Results Count */}
      {!loading && (
        <div className="mb-4 text-gray-600">
          Found{" "}
          <span className="font-semibold text-gray-900">{skills.length}</span>{" "}
          skill{skills.length !== 1 ? "s" : ""}
        </div>
      )}

      {/* Skills Grid */}
      {loading ? (
        <LoadingSpinner />
      ) : skills.length === 0 ? (
        <div className="card text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <p className="text-gray-500 text-lg">No skills found</p>
          <p className="text-gray-400 mt-2">
            Try adjusting your filters or search terms
          </p>
          {!user && (
            <Link
              to="/register"
              className="text-blue-600 mt-4 inline-block hover:underline"
            >
              Be the first to post a skill →
            </Link>
          )}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div
              key={skill._id}
              className="card hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Skill Type Badge */}
              <div className="flex justify-between items-start mb-3">
                <span
                  className={`text-xs px-2 py-1 rounded font-medium ${
                    skill.type === "offer"
                      ? "bg-green-100 text-green-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {skill.type === "offer" ? "🎯 Offering" : "📚 Requesting"}
                </span>
                <span className="text-xs text-gray-500 px-2 py-1 bg-gray-100 rounded">
                  {skill.category}
                </span>
              </div>

              {/* Skill Title */}
              <h3 className="text-xl font-semibold mb-2 text-gray-900 line-clamp-1">
                {skill.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 mb-4 line-clamp-2 text-sm">
                {skill.description}
              </p>

              {/* Delivery Method & User Info */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <FiMonitor className="flex-shrink-0" />
                  <span className="capitalize">{skill.deliveryMethod}</span>
                </div>

                {/* User Info - NO ADMIN BADGE SHOWN HERE */}
                <div className="flex items-center space-x-1 text-sm">
                  <span className="font-medium text-gray-900">
                    {skill.user?.name}
                  </span>
                  <span className="text-yellow-500">★</span>
                  <span className="text-gray-600">
                    {skill.user?.reputation?.toFixed(1) || "0.0"}
                  </span>
                </div>
              </div>

              {/* View Details Button */}
              <Link
                to={`/skill/${skill._id}`}
                className="btn-primary w-full text-center block"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}

      {/* Bottom CTA for Guests */}
      {!user && skills.length > 0 && (
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 text-center border border-blue-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Want to propose a swap?
          </h3>
          <p className="text-gray-600 mb-4">
            Create a free account to start swapping skills with amazing people
          </p>
          <Link to="/register" className="btn-primary inline-block">
            Create Free Account
          </Link>
        </div>
      )}
    </div>
  );
};

export default BrowseSkills;
