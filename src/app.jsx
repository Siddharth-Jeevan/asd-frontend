import React from "react";
import { Link } from "react-router-dom";

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-gray-900">
      {/* Center Card */}
      <div className="bg-white rounded-xl shadow-lg p-8 w-80 sm:w-[28rem] text-center">
        {/* Emoji + Title */}
        <div className="flex flex-col items-center justify-center mb-4">
          <div className="text-4xl mb-2">😊</div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome</h1>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-6">
          Welcome to the Real-Time Therapy System for ASD Patients. <br />
          This tool allows patients, guardians, and doctors to collaborate and
          track therapy sessions efficiently.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4">
          {/* ✅ Login Button redirects to /login */}
          <Link
            to="/login"
            className="px-5 py-2 bg-gray-200 text-gray-800 rounded-md font-medium hover:bg-gray-300 transition"
          >
            Log In
          </Link>

          {/* ✅ Sign Up Button redirects to /signup */}
          <Link
            to="/signup"
            className="px-5 py-2 bg-gray-200 text-gray-800 rounded-md font-medium hover:bg-gray-300 transition"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
