// src/pages/Login.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Simple validation
    if (!formData.email || !formData.password) {
      alert("Please enter both email and password.");
      return;
    }

    // 🔹 Save session details so dashboard can read them
    localStorage.setItem("userEmail", formData.email);
    localStorage.setItem("isLoggedIn", "true");

    alert("Login successful!");
    navigate("/dashboard"); // redirects to dashboard
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      {/* Login Card */}
      <div className="bg-white text-gray-900 rounded-xl shadow-lg p-8 w-80 sm:w-[26rem]">
        <h1 className="text-center text-gray-700 text-xl font-semibold mb-6 border-b border-gray-300 pb-2">
          Login to your account
        </h1>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Value"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Value"
              value={formData.password}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
              required
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-gray-900 text-white rounded-md py-2 font-medium hover:bg-gray-800 transition"
          >
            Log In
          </button>
        </form>

        {/* Forgot Password */}
        <div className="text-center mt-4">
          <button
            onClick={() => alert("Forgot password clicked")}
            className="text-sm text-gray-700 hover:text-black underline"
          >
            Forgot password?
          </button>
        </div>

        {/* Back / Signup */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-600">
            Don't have an account?{" "}
            <Link to="/signup" className="text-black font-medium underline">
              Sign up
            </Link>
          </p>

          <Link
            to="/"
            className="block mt-3 text-xs text-gray-500 hover:text-gray-700 underline"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
