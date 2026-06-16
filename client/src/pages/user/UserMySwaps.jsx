import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import LoadingSpinner from "../../components/LoadingSpinner";
import toast from "react-hot-toast";

const UserMySwaps = () => {
  const [swaps, setSwaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const currentUser = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchSwaps();
  }, []);

  const fetchSwaps = async () => {
    try {
      const response = await api.get("/swaps");
      setSwaps(response.data.data || []);
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to load swaps");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (swapId, status) => {
    try {
      await api.put(`/swaps/${swapId}/status`, { status });
      toast.success(`Swap ${status}!`);
      fetchSwaps();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update swap");
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-700",
      accepted: "bg-green-100 text-green-700",
      declined: "bg-red-100 text-red-700",
      completed: "bg-blue-100 text-blue-700",
    };
    return colors[status] || "bg-gray-100 text-gray-700";
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">My Swaps</h1>

      {swaps.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-500 text-lg">No swaps yet</p>
          <Link to="/user/browse" className="text-blue-600 mt-2 inline-block">
            Browse Skills to Start Swapping →
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {swaps.map((swap) => {
            const isReceiver =
              currentUser && swap.receiver?._id === currentUser._id;
            const isRequester =
              currentUser && swap.requester?._id === currentUser._id;

            return (
              <div key={swap._id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-start flex-wrap gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span
                        className={`px-2 py-1 rounded text-xs ${getStatusColor(swap.status)}`}
                      >
                        {swap.status.toUpperCase()}
                      </span>
                      <span className="text-xs text-gray-500">
                        {new Date(swap.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <p className="text-lg">
                      <span className="font-semibold">
                        {swap.requester?.name}
                      </span>
                      {" wants to swap with "}
                      <span className="font-semibold">
                        {swap.receiver?.name}
                      </span>
                    </p>

                    <p className="text-sm text-gray-600 mt-1">
                      📤 {swap.requesterSkill?.title} ↔️ 📥{" "}
                      {swap.receiverSkill?.title}
                    </p>

                    {swap.messages && swap.messages.length > 0 && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-600">
                          💬 "{swap.messages[swap.messages.length - 1]?.text}"
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          From:{" "}
                          {
                            swap.messages[swap.messages.length - 1]?.sender
                              ?.name
                          }
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    {swap.status === "pending" && isReceiver && (
                      <>
                        <button
                          onClick={() =>
                            handleStatusUpdate(swap._id, "accepted")
                          }
                          className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700"
                        >
                          ✅ Accept
                        </button>
                        <button
                          onClick={() =>
                            handleStatusUpdate(swap._id, "declined")
                          }
                          className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-700"
                        >
                          ❌ Decline
                        </button>
                      </>
                    )}

                    {swap.status === "accepted" &&
                      (isRequester || isReceiver) && (
                        <button
                          onClick={() =>
                            handleStatusUpdate(swap._id, "completed")
                          }
                          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
                        >
                          ✓ Mark Complete
                        </button>
                      )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default UserMySwaps;
