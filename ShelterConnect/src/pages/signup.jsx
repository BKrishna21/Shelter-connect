import React, { useState } from "react";
import { Link } from "react-router-dom";

const SignupPage = () => {
  const [activeTab, setActiveTab] = useState("user");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    organisationName: "",
    location: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Signup data:", { role: activeTab, ...formData });
    // Later: connect to backend API
  };

  return (
    <div className=" min-h-screen w-screen flex justify-center items-center bg-gradient-to-br from-indigo-500 via-pink-400 to-violet-500 overflow-y-auto py-10">
      <div className="w-full max-w-lg bg-white/70 backdrop-blur-lg shadow-2xl rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Join <span className="text-indigo-600">ShelterConnect</span>
        </h2>
        <p className="text-center text-gray-600 mb-6">
          Empowering communities through compassion ❤️
        </p>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={() => setActiveTab("user")}
            className={`px-6 py-2 rounded-full font-medium transition ${
              activeTab === "user"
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
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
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
                  placeholder="Enter organisation location"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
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
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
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
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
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
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg hover:opacity-90 transition"
          >
            {activeTab === "user" ? "Sign Up as User" : "Sign Up as Organisation"}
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
