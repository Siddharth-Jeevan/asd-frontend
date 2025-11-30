// src/pages/dashboard/QChat.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function QChat() {
  const navigate = useNavigate();

  function handleNext() {
    navigate("/dashboard/therapy");
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Q-CHAT Screening</h2>

      <p>Q-CHAT questions will be added here...</p>

      <button
        onClick={handleNext}
        className="px-4 py-2 bg-gray-900 text-white rounded mt-4"
      >
        Next → Therapy Suggestions
      </button>
    </div>
  );
}
