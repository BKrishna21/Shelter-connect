
import React, { useEffect, useState } from "react";
import ShelterCard from "./sheltercard.jsx";
import ShelterForm from "./shelterform.jsx";
import RequestsPanel from "./requestpanel.jsx";
import axios from "axios";

const ProviderDashboard = () => {
  const [shelters, setShelters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editShelter, setEditShelter] = useState(null);
  const [viewMode, setViewMode] = useState("shelters"); // 'shelters' or 'requests'
  const [requests, setRequests] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(false);
  const [errorRequests, setErrorRequests] = useState("");

  useEffect(() => {
    fetchShelters();
  }, []);

  useEffect(() => {
    if (viewMode === "requests") {
      fetchRequests();
    }
  }, [viewMode]);

  const fetchShelters = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const { data } = await axios.get("http://localhost:5000/api/shelters/my", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setShelters(data);
    } catch (error) {
      console.error("Error fetching shelters:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRequests = async () => {
    try {
      setLoadingRequests(true);
      setErrorRequests("");
      const token = localStorage.getItem("token");
      const { data } = await axios.get("http://localhost:5000/api/shelters/connection-requests", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setRequests(data);
    } catch (error) {
      setErrorRequests("Failed to load connection requests.");
      console.error("Error fetching connection requests:", error);
    } finally {
      setLoadingRequests(false);
    }
  };

  const handleAddNew = () => {
    setEditShelter(null);
    setShowForm(true);
  };

  const handleEdit = (shelter) => {
    setEditShelter(shelter);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this shelter?");
    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/shelters/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Update local state after successful deletion
      setShelters((prev) => prev.filter((s) => s._id !== id));
    } catch (error) {
      console.error("Failed to delete shelter:", error);
      alert("Error deleting shelter. Please try again.");
    }
  };

  return (
    <div className="w-screen min-h-screen bg-gradient-to-br from-[#0fadb0] via-[#6996a4] to-[#c769ae] text-white p-6 font-sans overflow-x-hidden flex-1  px-4 py-12">
      {/* Sticky Header */}
      <div className="sticky top-0 bg-opacity-30 backdrop-blur-lg z-50 p-4 rounded-b-lg shadow-lg mb-6 border-b border-white/10">
        <div className="w-screen-xl mx-auto flex justify-between items-center px-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-white drop-shadow-lg">
            {viewMode === "shelters" ? "🏠 My Shelters" : "📬 Connection Requests"}
          </h1>
          <div className="flex space-x-4">
            <button
              onClick={() => setViewMode("shelters")}
              className={`px-6 py-2 font-semibold rounded-xl shadow-lg transition-transform duration-300 ${
                viewMode === "shelters"
                  ? "bg-blue-700 text-white"
                  : "bg-blue-500 hover:bg-blue-600 text-white"
              }`}
            >
              Shelters
            </button>
            <button
              onClick={() => setViewMode("requests")}
              className={`px-6 py-2 font-semibold rounded-xl shadow-lg transition-transform duration-300 ${
                viewMode === "requests"
                  ? "bg-purple-700 text-white"
                  : "bg-purple-500 hover:bg-purple-600 text-white"
              }`}
            >
              Connection Requests
            </button>
            {viewMode === "shelters" && (
              <button
                onClick={handleAddNew}
                className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
              >
                + Add New Shelter
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-screen-xl mx-auto space-y-8 px-4">
        {viewMode === "shelters" ? (
          loading ? (
            <p className="text-lg animate-pulse text-gray-300">Loading shelters...</p>
          ) : shelters.length === 0 ? (
            <p className="text-lg text-gray-300">
              No shelters found. Click "Add New Shelter" to create one.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {shelters.map((shelter) => (
                <div key={shelter._id}>
                  <ShelterCard
                    shelter={shelter}
                    onEdit={() => handleEdit(shelter)}
                    onDelete={() => handleDelete(shelter._id)}
                  />
                </div>
              ))}
            </div>
          )
        ) : loadingRequests ? (
          <p className="text-lg animate-pulse text-gray-300">Loading connection requests...</p>
        ) : errorRequests ? (
          <p className="text-lg text-red-300">{errorRequests}</p>
        ) : requests.length === 0 ? (
          <p className="text-lg text-gray-300">No connection requests at the moment.</p>
        ) : (
          <RequestsPanel
            requests={requests}
            refreshRequests={fetchRequests}
          />
        )}
      </div>

      {/* Shelter Form Modal */}
      {showForm && (
        <ShelterForm
          shelter={editShelter}
          onClose={() => setShowForm(false)}
          refreshShelters={fetchShelters}
        />
      )}
    </div>
  );
};

export default ProviderDashboard;
