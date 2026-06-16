import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../../services/api";
import { AuthContext } from "../../context/AuthContext";
import LoadingSpinner from "../../components/LoadingSpinner";
import toast from "react-hot-toast";

const UserSkillDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [skill, setSkill] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [showProposal, setShowProposal] = useState(false);
  const [userSkills, setUserSkills] = useState([]);
  const [selectedSkill, setSelectedSkill] = useState("");

  useEffect(() => {
    fetchSkill();
    if (user) {
      fetchUserSkills();
    }
  }, [id, user]);

  const fetchSkill = async () => {
    try {
      const response = await api.get(`/skills/${id}`);
      setSkill(response.data.data);
    } catch (error) {
      toast.error("Skill not found");
      navigate("/user/browse");
    } finally {
      setLoading(false);
    }
  };

  const fetchUserSkills = async () => {
    try {
      const response = await api.get(`/skills/user/${user._id}`);
      const offerSkills = response.data.data.filter((s) => s.type === "offer");
      setUserSkills(offerSkills);
    } catch (error) {
      console.error("Error fetching user skills:", error);
    }
  };

  const handleProposeSwap = async () => {
    if (!selectedSkill) {
      toast.error("Please select a skill you want to offer");
      return;
    }

    try {
      await api.post("/swaps", {
        requesterSkill: selectedSkill,
        receiverSkill: skill._id,
        receiverId: skill.user._id,
        message: message,
      });
      toast.success("Swap proposal sent successfully!");
      navigate("/user/my-swaps");
    } catch (error) {
      console.error("Swap error:", error);
      toast.error(error.response?.data?.message || "Failed to propose swap");
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!skill) return null;

  const isOwner = user && skill.user._id === user._id;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span
              className={`px-3 py-1 rounded text-sm ${skill.type === "offer" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}
            >
              {skill.type === "offer" ? "📤 Offering" : "📥 Requesting"}
            </span>
            <h1 className="text-3xl font-bold mt-3">{skill.title}</h1>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Posted by</p>
            <p className="font-semibold">{skill.user.name}</p>
            <div className="flex items-center mt-1">
              <span className="text-yellow-500">★</span>
              <span className="ml-1">{skill.user.reputation || "0.0"}</span>
            </div>
          </div>
        </div>

        <div className="border-t pt-4">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-sm text-gray-500">Category</p>
              <p className="font-medium">{skill.category}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Delivery</p>
              <p className="font-medium capitalize">{skill.deliveryMethod}</p>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-sm text-gray-500 mb-2">Description</p>
            <p className="text-gray-700 whitespace-pre-wrap">
              {skill.description}
            </p>
          </div>

          {!isOwner && (
            <div>
              {!showProposal ? (
                <button
                  onClick={() => {
                    if (userSkills.length === 0) {
                      toast.error(
                        "You need to post a skill you can offer first",
                      );
                      navigate("/user/create-skill");
                      return;
                    }
                    setShowProposal(true);
                  }}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                >
                  Propose a Swap
                </button>
              ) : (
                <div className="border rounded-lg p-4">
                  <div className="mb-4">
                    <label className="block text-gray-700 mb-2">
                      Select your skill to offer *
                    </label>
                    <select
                      value={selectedSkill}
                      onChange={(e) => setSelectedSkill(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">-- Select a skill you offer --</option>
                      {userSkills.map((s) => (
                        <option key={s._id} value={s._id}>
                          {s.title} ({s.category})
                        </option>
                      ))}
                    </select>
                    {userSkills.length === 0 && (
                      <p className="text-red-500 text-sm mt-1">
                        You don't have any skills to offer.
                        <Link
                          to="/user/create-skill"
                          className="text-blue-600 ml-1"
                        >
                          Post a skill first
                        </Link>
                      </p>
                    )}
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 mb-2">
                      Message (optional)
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={`Hi ${skill.user.name}, I'm interested in swapping skills with you...`}
                      rows="3"
                      className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowProposal(false)}
                      className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleProposeSwap}
                      disabled={!selectedSkill}
                      className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Send Proposal
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {isOwner && (
            <div className="bg-gray-100 rounded-lg p-4 text-center">
              <p className="text-gray-600">This is your skill listing</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserSkillDetails;
