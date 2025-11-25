

import React, { useEffect, useState } from "react";
import axios from "axios";

const RequestsPanel = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const { data } = await axios.get(
        "http://localhost:5000/api/shelters/requests/incoming",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setRequests(data);
    } catch (err) {
      console.error("Error fetching requests:", err);
      setError("Failed to load requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // Handle Accept or Reject action
  const handleResponse = async (requestId, action) => {
    try {
      const token = localStorage.getItem("token");

      // Determine the API endpoint based on action
      const url =
        action === "accepted"
          ? `http://localhost:5000/api/shelters/requests/${requestId}/accept`
          : action === "rejected"
          ? `http://localhost:5000/api/shelters/requests/${requestId}/reject`
          : null;

      if (!url) throw new Error("Invalid action");

      await axios.post(
        url,
        null, // No body needed since action is in URL
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Update the request status locally immediately after success
      setRequests((prev) =>
        prev.map((req) =>
          req._id === requestId
            ? { ...req, status: action, respondedAt: new Date().toISOString() }
            : req
        )
      );
    } catch (err) {
      console.error("Failed to update request:", err);
      alert("Something went wrong. Try again.");
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md text-gray-800">
      <h2 className="text-2xl font-bold mb-4">Incoming Connection Requests</h2>

      {loading && <p className="text-gray-600">Loading requests...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && requests.length === 0 && (
        <p className="text-gray-600">No requests at the moment.</p>
      )}

      <div className="space-y-4">
        {requests.map((req) => (
          <div
            key={req._id}
            className="border border-gray-300 rounded-lg p-4 bg-gray-50 shadow-sm"
          >
            <p className="font-semibold text-lg">
              Seeker: {req.seeker?.name || "Unnamed User"}
            </p>
            <p className="text-sm text-gray-700">Message: {req.message}</p>
            <p className="text-sm text-gray-700 mb-2">
              Shelter: {req.shelter?.title || "Unknown Shelter"}
            </p>
            <p className="text-sm text-gray-700 mb-2">
              Status:{" "}
              <span
                className={`font-medium ${
                  req.status === "accepted"
                    ? "text-green-600"
                    : req.status === "rejected"
                    ? "text-red-600"
                    : "text-yellow-600"
                }`}
              >
                {req.status}
              </span>
            </p>

            {req.status === "pending" && (
              <div className="flex gap-3 mt-2">
                <button
                  onClick={() => handleResponse(req._id, "accepted")}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                >
                  Accept
                </button>
                <button
                  onClick={() => handleResponse(req._id, "rejected")}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
                >
                  Reject
                </button>
              </div>
            )}

            {req.status !== "pending" && (
              <p className="text-xs text-gray-500 mt-1">
                Responded At: {new Date(req.respondedAt).toLocaleString()}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RequestsPanel;
