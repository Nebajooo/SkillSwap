import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { skillService } from "../services/skillService";
import { swapService } from "../services/swapService";
import { AuthContext } from "../context/AuthContext";
import LoadingSpinner from "../components/layout/LoadingSpinner";
import toast from "react-hot-toast";

const SkillDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [skill, setSkill] = useState(null);
  const [loading, setLoading] = useState(true);
  const [proposalMessage, setProposalMessage] = useState("");
  const [showProposalForm, setShowProposalForm] = useState(false);

  useEffect(() => {
    fetchSkill();
  }, [id]);

  const fetchSkill = async () => {
    try {
      const data = await skillService.getSkillById(id);
      setSkill(data.data);
    } catch (error) {
      console.error("Error fetching skill:", error);
      toast.error("Skill not found");
    } finally {
      setLoading(false);
    }
  };

  const handleProposeSwap = async () => {
    // Check if user is logged in
    if (!user) {
      toast.error("Please login to propose a swap");
      navigate("/login");
      return;
    }

    // Check if user has skills to offer
    if (!user.skillsOffered || user.skillsOffered.length === 0) {
      toast.error("You need to post a skill before proposing a swap");
      navigate("/create-skill");
      return;
    }

    try {
      await swapService.createSwap({
        requesterSkill: user.skillsOffered[0],
        receiverSkill: skill._id,
        receiverId: skill.user._id,
        message: proposalMessage,
      });
      toast.success("Swap proposal sent!");
      navigate("/my-swaps");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to propose swap");
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!skill) return <div className="text-center py-12">Skill not found</div>;

  const isOwner = user && skill.user._id === user._id;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="card">
        <div className="mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span
                className={`inline-block px-3 py-1 rounded text-sm ${skill.type === "offer" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}
              >
                {skill.type === "offer" ? "Offering" : "Requesting"}
              </span>
              <h1 className="text-3xl font-bold mt-3">{skill.title}</h1>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Posted by</p>
              <p className="font-semibold">{skill.user.name}</p>
              <div className="flex items-center justify-end mt-1">
                <span className="text-yellow-500">★</span>
                <span className="text-sm ml-1">
                  {skill.user.reputation?.toFixed(1) || "0.0"}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {skill.user.completedSwaps || 0} swaps completed
              </p>
            </div>
          </div>

          <div className="border-t pt-4 mt-4">
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-sm text-gray-500">Category</p>
                <p className="font-medium">{skill.category}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Delivery Method</p>
                <p className="font-medium capitalize">{skill.deliveryMethod}</p>
              </div>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-500 mb-2">Description</p>
              <p className="text-gray-700 whitespace-pre-wrap">
                {skill.description}
              </p>
            </div>

            {/* Different buttons based on user status */}
            {!isOwner && (
              <div>
                {!user ? (
                  // Guest user - show login prompt
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
                    <p className="text-blue-800 mb-3">
                      Want to propose a swap for this skill?
                    </p>
                    <Link to="/login" className="btn-primary inline-block">
                      Login to Propose Swap
                    </Link>
                    <p className="text-sm text-gray-600 mt-3">
                      Don't have an account?{" "}
                      <Link to="/register" className="text-blue-600">
                        Sign up free
                      </Link>
                    </p>
                  </div>
                ) : !showProposalForm ? (
                  <button
                    onClick={() => setShowProposalForm(true)}
                    className="btn-primary w-full"
                  >
                    Propose a Swap
                  </button>
                ) : (
                  <div className="border rounded-lg p-4">
                    <label className="block text-gray-700 mb-2">
                      Send a message to {skill.user.name}
                    </label>
                    <textarea
                      placeholder="Hi! I'm interested in swapping skills with you..."
                      value={proposalMessage}
                      onChange={(e) => setProposalMessage(e.target.value)}
                      rows="4"
                      className="input-field mb-3"
                    />
                    <div className="flex gap-3">
                      <button
                        onClick={() => setShowProposalForm(false)}
                        className="btn-secondary flex-1"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleProposeSwap}
                        className="btn-primary flex-1"
                      >
                        Send Proposal
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Show message if user owns this skill */}
            {isOwner && (
              <div className="bg-gray-100 rounded-lg p-4 text-center">
                <p className="text-gray-600">This is your skill listing</p>
                <Link
                  to="/dashboard"
                  className="text-blue-600 mt-2 inline-block"
                >
                  Go to Dashboard →
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillDetails;
