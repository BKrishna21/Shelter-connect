
import React, { useState, useEffect } from "react";
import axios from "axios";

const ShelterForm = ({ shelter, onClose, refreshShelters }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState({ lat: null, lng: null, address: "" });
  const [capacity, setCapacity] = useState("");
  const [rules, setRules] = useState("");
  const [availability, setAvailability] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (shelter) {
      setTitle(shelter.title);
      setDescription(shelter.description);
      setLocation(shelter.location || { lat: null, lng: null, address: "" });
      setCapacity(shelter.capacity);
      setRules(shelter.rules);
      setAvailability(shelter.availability);
    }
  }, [shelter]);

  // ✅ Geocode address using OpenStreetMap Nominatim API
  const geocodeAddress = async (address) => {
    try {
      const response = await axios.get("https://nominatim.openstreetmap.org/search", {
        params: {
          q: address,
          format: "json",
          limit: 1,
        },
        headers: {
          "Accept-Language": "en",
          "User-Agent": "dafop69692@djkux.com",
        },
      });

      if (response.data.length === 0) {
        alert("Address not found. Please enter a valid address.");
        return null;
      }

      const result = response.data[0];
      return {
        lat: parseFloat(result.lat),
        lng: parseFloat(result.lon),
        address: result.display_name,
      };
    } catch (error) {
      console.error("Geocoding error:", error);
      alert("Error fetching coordinates. Please try again.");
      return null;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const geoLocation = await geocodeAddress(location.address);
      if (!geoLocation) {
        setLoading(false);
        return;
      }

      const token = localStorage.getItem("token");

      const shelterData = {
        title,
        description,
        location: geoLocation,
        capacity,
        rules,
        availability,
      };

      if (shelter) {
        await axios.put(
          `http://localhost:5000/api/shelters/${shelter._id}`,
          shelterData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        await axios.post(
          "http://localhost:5000/api/shelters",
          shelterData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }

      refreshShelters();
      onClose();
    } catch (error) {
      console.error("Error saving shelter:", error);
      alert("Something went wrong while saving the shelter.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 flex justify-center items-start z-50 overflow-auto pt-24 px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-xl mx-auto mb-20 border border-gray-200">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-6 text-center">
          {shelter ? "Edit Shelter" : "Add New Shelter"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="Enter shelter title"
              className="w-full border text-black border-gray-300 rounded-lg px-4 py-3 shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-400 transition"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              placeholder="Brief description about the shelter"
              className="w-full border text-black border-gray-300 rounded-lg px-4 py-3 shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-400 transition resize-none"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Location (Address)</label>
            <input
              type="text"
              value={location.address || ""}
              onChange={(e) => setLocation({ ...location, address: e.target.value })}
              required
              placeholder="Enter full address (e.g., 123 Street, City, State)"
              className="w-full border text-black border-gray-300 rounded-lg px-4 py-3 shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-400 transition"
            />
          </div>

          {/* Capacity */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Capacity</label>
            <input
              type="number"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              required
              min="1"
              placeholder="Number of people shelter can accommodate"
              className="w-full border text-black border-gray-300 rounded-lg px-4 py-3 shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-400 transition"
            />
          </div>

          {/* Rules */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Rules</label>
            <input
              type="text"
              value={rules}
              onChange={(e) => setRules(e.target.value)}
              placeholder="e.g., No smoking, No pets"
              className="w-full border text-black border-gray-300 rounded-lg px-4 py-3 shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-400 transition"
            />
          </div>

          {/* Availability */}
          <div className="flex items-center gap-4">
            <label className="text-gray-700 font-semibold">Availability:</label>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value === "true")}
              className="border text-black border-gray-300 rounded-lg px-4 py-3 shadow-sm focus:outline-none focus:ring-4 focus:ring-blue-400 transition"
            >
              <option value="true">Available</option>
              <option value="false">Full</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 mt-8">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-400 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Shelter"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ShelterForm;


