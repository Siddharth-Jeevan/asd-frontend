// src/pages/dashboard/Dashboard.jsx
import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

// INPUT pages
import FacialEmotion from "../input/facialemotions.jsx";
import Engagement from "../input/engagement.jsx";
import EEG from "../input/eeg.jsx";
import SpeechEmotion from "../input/speechemotion.jsx";
import Behavior from "../input/behavior.jsx";
import QChat from "../input/qchat.jsx";

// OUTPUT pages
import Therapy from "./therapy.jsx";
import Report from "./report.jsx";
import BookAppointment from "./Bookappointment.jsx";

export default function Dashboard() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);        // account dropdown
  const [isTherapyOpen, setIsTherapyOpen] = useState(true);   // therapy submenu

  const userEmail = localStorage.getItem("userEmail") || "user@example.com";
  const avatarInitial = (userEmail[0] || "U").toUpperCase();

  function handleLogout() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    setIsMenuOpen(false);
    navigate("/");
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-xl p-5 flex flex-col relative">
        {/* Logo + account */}
        <div className="flex items-center justify-between mb-6 pr-1">
          <h1
            className="text-2xl font-extrabold text-gray-900 cursor-pointer"
            onClick={() => navigate("/dashboard/therapy")}
          >
            NeuroCalm
          </h1>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="w-9 h-9 rounded-full bg-gray-900 flex items-center justify-center text-white hover:bg-gray-800 transition"
            >
              <span className="text-sm font-semibold">{avatarInitial}</span>
            </button>

            {isMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-lg py-2 z-50">
                <p className="px-4 py-2 text-sm text-gray-700 border-b border-gray-200 break-all">
                  {userEmail}
                </p>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  Log out
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-1 text-gray-700">
          {/* Therapy + submenu */}
          <div>
            <button
              type="button"
              onClick={() => setIsTherapyOpen((prev) => !prev)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-md hover:bg-gray-200 text-left font-medium"
            >
              <span>Therapy</span>
              <span className="text-xs text-gray-500">
                {isTherapyOpen ? "▾" : "▸"}
              </span>
            </button>

            {isTherapyOpen && (
              <div className="mt-1 ml-3 flex flex-col gap-1 text-sm">
                <button
                  onClick={() => navigate("/dashboard/therapy")}
                  className="px-3 py-2 rounded-md hover:bg-gray-200 text-left font-semibold"
                >
                  Therapy summary (PDF)
                </button>

                <div className="mt-1 text-[13px] text-gray-500 px-3">
                  Inputs:
                </div>

                <button
                  onClick={() => navigate("/dashboard/emotion")}
                  className="px-5 py-1.5 rounded-md hover:bg-gray-200 text-left"
                >
                  1. Facial Emotion
                </button>
                <button
                  onClick={() => navigate("/dashboard/engagement")}
                  className="px-5 py-1.5 rounded-md hover:bg-gray-200 text-left"
                >
                  2. Engagement
                </button>
                <button
                  onClick={() => navigate("/dashboard/eeg")}
                  className="px-5 py-1.5 rounded-md hover:bg-gray-200 text-left"
                >
                  3. EEG
                </button>
                <button
                  onClick={() => navigate("/dashboard/speech")}
                  className="px-5 py-1.5 rounded-md hover:bg-gray-200 text-left"
                >
                  4. Speech Emotion
                </button>
                <button
                  onClick={() => navigate("/dashboard/behavior")}
                  className="px-5 py-1.5 rounded-md hover:bg-gray-200 text-left"
                >
                  5. Behavior
                </button>
                <button
                  onClick={() => navigate("/dashboard/qchat")}
                  className="px-5 py-1.5 rounded-md hover:bg-gray-200 text-left"
                >
                  6. Q-CHAT
                </button>
              </div>
            )}
          </div>

          {/* Report */}
          <button
            onClick={() => navigate("/dashboard/report")}
            className="mt-2 px-3 py-2 rounded-md hover:bg-gray-200 text-left font-medium"
          >
            Report
          </button>

          {/* Book Appointment */}
          <button
            onClick={() => navigate("/dashboard/appointment")}
            className="px-3 py-2 rounded-md hover:bg-gray-200 text-left font-medium"
          >
            Book appointment
          </button>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-grow p-6 overflow-y-auto">
        <Routes>
          {/* Input routes (still needed for flow) */}
          <Route path="/" element={<Therapy />} />
          <Route path="emotion" element={<FacialEmotion />} />
          <Route path="engagement" element={<Engagement />} />
          <Route path="eeg" element={<EEG />} />
          <Route path="speech" element={<SpeechEmotion />} />
          <Route path="behavior" element={<Behavior />} />
          <Route path="qchat" element={<QChat />} />

          {/* Output + new pages */}
          <Route path="therapy" element={<Therapy />} />
          <Route path="report" element={<Report />} />
          <Route path="appointment" element={<BookAppointment />} />
        </Routes>
      </main>
    </div>
  );
}
