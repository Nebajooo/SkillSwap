// MySwaps.jsx
import React, { useState, useEffect } from "react";
import { swapService } from "../services/swapService";
import LoadingSpinner from "../components/layout/LoadingSpinner";

const MySwaps = () => {
  const [swaps, setSwaps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSwaps();
  }, []);

  const fetchSwaps = async () => {
    try {
      const data = await swapService.getUserSwaps();
      setSwaps(data.data);
    } catch (error) {
      console.error("Error fetching swaps:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "accepted":
        return "bg-green-100 text-green-700";
      case "completed":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">My Swaps</h1>

      {swaps.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500">
            No swaps yet. Browse skills to start swapping!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {swaps.map((swap) => (
            <div key={swap._id} className="card">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="font-semibold">
                    {swap.requester.name} ↔ {swap.receiver.name}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    {swap.requesterSkill.title} ↔ {swap.receiverSkill.title}
                  </p>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded ${getStatusColor(swap.status)}`}
                >
                  {swap.status.toUpperCase()}
                </span>
              </div>
              <div className="text-sm text-gray-500">
                Created: {new Date(swap.createdAt).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MySwaps;
