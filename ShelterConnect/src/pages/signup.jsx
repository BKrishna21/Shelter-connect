

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const SignupPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("seeker");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    organisationName: "",
    location: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  try {
    let lat = null;
    let lng = null;

    // Organisation-specific logic: geocode location
    if (activeTab === "organisation") {
      if (!formData.organisationName || !formData.location) {
        setError("Organisation Name and Location are required");
        setLoading(false);
        return;
      }

      // Geocode using OpenStreetMap Nominatim
      const geoRes = await axios.get("https://nominatim.openstreetmap.org/search", {
        params: {
          q: formData.location,
          format: "json",
          limit: 1,
        },
        headers: {
          "Accept-Language": "en",
          "User-Agent":"dafop69692@djkux.com"
        },
      });

      if (geoRes.data.length === 0) {
        setError("Invalid location. Please enter a valid address.");
        setLoading(false);
        return;
      }

      lat = parseFloat(geoRes.data[0].lat);
      lng = parseFloat(geoRes.data[0].lon);
    }

    // Send signup request to backend
    const { data } = await axios.post("http://localhost:5000/api/auth/register", {
      role: activeTab,
      ...formData,
      ...(activeTab === "organisation" ? { lat, lng } : {}), // only send lat/lng for org
    });

    // ✅ Log registered role for verification
    console.log("Registered user role:", data.user.role);

    // Save JWT token
    localStorage.setItem("token", data.token);

    // Redirect based on role
    const role = data.user.role;
    console.log("Logged in user role:", role);

    if (role === "provider" || role === "organisation") {
      navigate("/provider-dashboard");
    } else if (role === "seeker") {
      navigate("/seeker-dashboard");
    } else if (role === "admin") {
      navigate("/admin-dashboard");
    } else {
      setError("Unknown user role");
    }
  } catch (err) {
    console.error("Signup error:", err);
    setError(err.response?.data?.message || "Signup failed");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen w-screen flex justify-center items-center bg-gradient-to-br from-indigo-500 via-pink-400 to-violet-500 overflow-y-auto py-10">
      <div className="w-screen max-w-lg bg-white/70 backdrop-blur-lg shadow-2xl rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Join <span className="text-indigo-600">ShelterConnect</span>
        </h2>
        <p className="text-center text-gray-600 mb-6">
          Empowering communities through compassion ❤️
        </p>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => setActiveTab("seeker")}
            className={`px-6 py-2 rounded-full font-medium transition ${
              activeTab === "seeker"
                ? "bg-indigo-600 text-white shadow-md"
                : "bg-white/60 text-gray-700 hover:bg-indigo-100"
            }`}
          >
            User Signup
          </button>
          <button
            onClick={() => setActiveTab("organisation")}
            className={`px-6 py-2 rounded-full font-medium transition ${
              activeTab === "organisation"
                ? "bg-indigo-600 text-white shadow-md"
                : "bg-white/60 text-gray-700 hover:bg-indigo-100"
            }`}
          >
            Organisation Signup
          </button>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {activeTab === "organisation" && (
            <>
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Organisation Name
                </label>
                <input
                  type="text"
                  name="organisationName"
                  value={formData.organisationName}
                  onChange={handleChange}
                  required
                  placeholder="Enter organisation name"
                  className="w-full px-4 py-3 text-black rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  placeholder="Enter organisation location"
                  className="w-full px-4 py-3 text-black rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-gray-700 font-medium mb-2">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your name"
              className="w-full px-4 py-3 text-black rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-xl text-black border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Create a password"
              className="w-full px-4 py-3 rounded-xl text-black border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg hover:opacity-90 transition"
          >
            {loading
              ? "Signing up..."
              : activeTab === "seeker"
              ? "Sign Up as User"
              : "Sign Up as Organisation"}
          </button>
        </form>

        <div className="text-center mt-6 text-gray-700">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-700 font-semibold hover:underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
