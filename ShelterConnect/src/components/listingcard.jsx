

import React, { useState, useEffect } from "react";
import axios from "axios";

const ListingCard = ({ listing, refreshListings }) => {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [status, setStatus] = useState(""); // "pending", "accepted", "rejected", or ""
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  // 🔄 Fetch request status (initial + polling)
  useEffect(() => {
    let intervalId;

    const checkExistingRequest = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:5000/api/seeker/request-status/${listing._id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (data.status) {
          setSent(true);
          setStatus(data.status);
        } else {
          setSent(false);
          setStatus("");
        }
      } catch (err) {
        if (err.response?.status === 404) {
          setSent(false);
          setStatus("");
        } else {
          console.error("Failed to fetch request status", err);
          setError("Failed to check connection request status.");
        }
      }
    };

    // ✅ Run immediately on mount
    checkExistingRequest();

    // 🔁 Poll every 10 seconds to stay in sync with backend
    intervalId = setInterval(checkExistingRequest, 10000);

    // 🧹 Cleanup on unmount
    return () => clearInterval(intervalId);
  }, [listing._id, token]);

  // 📨 Handle sending connection request
  const handleConnect = async () => {
    const confirmSend = window.confirm(
      "Send a connection request to this provider?"
    );
    if (!confirmSend) return;

    try {
      setSending(true);
      setError("");

      await axios.post(
        "http://localhost:5000/api/seeker/connect",
        {
          shelterId: listing._id,
          message: "Hello, I'm interested in your shelter listing.",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Optimistic UI update
      setSent(true);
      setStatus("pending");

      if (refreshListings) refreshListings();
    } catch (err) {
      console.error("Error in sending request:", err);
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Failed to send connection request.");
      }
    } finally {
      setSending(false);
    }
  };

  // // 🎨 Display appropriate button text
  // const renderStatus = () => {
  //   if (sending) return "Sending...";
  //   if (!sent) return "Send Connection Request";
  //   if (status === "pending")
  //     return "Connection request sent (waiting for reply)";
  //   if (status === "accepted") return "✅ Request accepted";
  //   if (status === "rejected") return "❌ Request rejected";
  //   return "Send Connection Request";
  // };

  // // 🎨 Style button according to status
  // const getButtonStyle = () => {
  //   if (sending) return "bg-yellow-500 text-white cursor-wait";
  //   if (status === "accepted") return "bg-green-600 text-white  cursor-default";
  //   if (status === "rejected") return "bg-red-500 text-white  cursor-default";
  //   if (sent) return "bg-gray-400 text-white cursor-not-allowed";
  //   return "bg-blue-600 text-white hover:bg-blue-700";
  // };

  // 🎨 Display appropriate button text
    const renderStatus = () => {
      if (sending) return "Sending...";
      if (!sent) return "Send Connection Request";
      if (status === "pending") return "Connection request sent (waiting for reply)";
      if (status === "accepted") return "✅ Request accepted";
      if (status === "rejected") return "❌ Request rejected";
      return "Send Connection Request";
    };

    // 🎨 Style button according to status
    const getButtonStyle = () => {
      switch (status) {
        case "accepted":
          return "bg-green-600 text-white cursor-default";
        case "rejected":
          return "bg-red-500 text-white cursor-default";
        case "pending":
          return "bg-yellow-500 text-white cursor-wait";
        default:
          return "bg-blue-600 text-white hover:bg-blue-700";
      }
    };


  return (
    <div className="bg-white text-gray-800 rounded-lg shadow p-4">
      <h2 className="text-xl font-semibold mb-2">{listing.title}</h2>
      <p className="text-sm mb-1">{listing.description}</p>
      <p className="text-sm text-gray-600 mb-1">
        <strong>Location:</strong> {listing.location?.address || "N/A"}
      </p>
      <p className="text-sm text-gray-600 mb-1">
        <strong>Capacity:</strong> {listing.capacity || "N/A"}
      </p>
      <p className="text-sm text-gray-600 mb-1">
        <strong>Rules:</strong> {listing.rules || "None"}
      </p>
      <p className="text-sm text-gray-600 mb-3">
        <strong>Available:</strong> {listing.availability ? "✅ Yes" : "❌ No"}
      </p>

      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

      {/* <button
        onClick={handleConnect}
        disabled={sending || sent}
        className={`mt-2 px-4 py-2 rounded transition ${getButtonStyle()}`}
        title={
          sent
            ? `Current status: ${status}`
            : "Send connection request to this shelter"
        }
      >
        {renderStatus()}
      </button> */}

      <button
          onClick={handleConnect}
          disabled={sending || status === "accepted" || status === "rejected"}
          className={`mt-2 px-4 py-2 rounded transition ${getButtonStyle()}`}
          title={
            sent
              ? `Current status: ${status}`
              : "Send connection request to this shelter"
          }
        >
          {renderStatus()}
      </button>
    </div>
  );
};

export default ListingCard;

