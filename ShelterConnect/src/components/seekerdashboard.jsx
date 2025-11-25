


import React, { useEffect, useState } from "react";
import axios from "axios";
import ListingCard from "./listingcard.jsx";
import MapView from "./mapview.jsx";

const SeekerDashboard = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState("list"); // 'list' or 'map'
  const [error, setError] = useState("");

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");

      const url = `http://localhost:5000/api/seeker/listings?availability=true`;

      const { data } = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setListings(data);
    } catch (err) {
      setError("Failed to load listings.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-screen min-h-screen bg-gradient-to-br from-[#0fadb0] via-[#6996a4] to-[#c769ae] text-white p-6 font-sans overflow-x-hidden">
      {/* Sticky Header */}
      <div className="sticky top-0 bg-opacity-30 backdrop-blur-lg z-50 p-4 rounded-b-lg shadow-lg mb-6 border-b border-white/10">
        <div className="w-screen-xl mx-auto flex justify-between items-center px-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-white drop-shadow-lg">
            🏠 Available Shelters
          </h1>
          <button
            onClick={() => setViewMode(viewMode === "list" ? "map" : "list")}
            className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
          >
            Switch to {viewMode === "list" ? "Map" : "List"} View
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-screen-xl mx-auto space-y-8 px-4">
        {loading ? (
          <p className="text-lg animate-pulse text-gray-300">Loading shelters...</p>
        ) : error ? (
          <p className="text-lg text-red-300">{error}</p>
        ) : listings.length === 0 ? (
          <p className="text-lg text-gray-300">No shelters found.</p>
        ) : viewMode === "list" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {listings.map((listing) => (
              <div key={listing._id}>
                <ListingCard listing={listing} refreshListings={fetchListings} />
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-lg overflow-hidden shadow-lg">
            <MapView shelters={listings} />
          </div>
        )}
      </div>
    </div>
  );
};

export default SeekerDashboard;

