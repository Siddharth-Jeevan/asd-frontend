import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    patientName: "",
    guardianName: "",
    doctorName: "",
    hospitalName: "",
    hospitalId: "",
    reportFile: null,
  });

  function handleChange(e) {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    // For now, just log data and redirect to login
    console.log("Sign Up Data:", formData);
    alert("Sign-up successful! Redirecting to login...");
    navigate("/login");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="bg-white text-gray-900 rounded-xl shadow-lg p-8 w-80 sm:w-[28rem]">
        <h1 className="text-center text-gray-700 text-xl font-semibold mb-6 border-b border-gray-300 pb-2">
          Create an Account
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Patient Name */}
          <div>
            <label className="block text-sm font-medium mb-1">Patient Name</label>
            <input
              type="text"
              name="patientName"
              placeholder="Enter patient name"
              value={formData.patientName}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>

          {/* Guardian Name */}
          <div>
            <label className="block text-sm font-medium mb-1">Guardian Name</label>
            <input
              type="text"
              name="guardianName"
              placeholder="Enter guardian name"
              value={formData.guardianName}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>

          {/* Doctor Name */}
          <div>
            <label className="block text-sm font-medium mb-1">Doctor Name</label>
            <input
              type="text"
              name="doctorName"
              placeholder="Enter doctor name"
              value={formData.doctorName}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>

          {/* Hospital Name */}
          <div>
            <label className="block text-sm font-medium mb-1">Hospital Name</label>
            <input
              type="text"
              name="hospitalName"
              placeholder="Enter hospital name"
              value={formData.hospitalName}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>

          {/* Hospital ID */}
          <div>
            <label className="block text-sm font-medium mb-1">Hospital ID</label>
            <input
              type="text"
              name="hospitalId"
              placeholder="Enter hospital ID"
              value={formData.hospitalId}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>

          {/* Upload Report */}
          <div>
            <label className="block text-sm font-medium mb-1">ASD Hospital Report</label>
            <input
              type="file"
              name="reportFile"
              accept=".pdf,.jpg,.png"
              onChange={handleChange}
              required
              className="w-full text-sm border border-gray-300 rounded-md px-3 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-gray-900 text-white rounded-md py-2 font-medium hover:bg-gray-800 transition"
          >
            Sign Up
          </button>
        </form>

        {/* Already have account */}
        <div className="text-center mt-4">
          <p className="text-sm text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-black font-medium underline">
              Log in
            </Link>
          </p>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-4">
          <Link to="/" className="text-xs text-gray-500 hover:text-gray-700 underline">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
