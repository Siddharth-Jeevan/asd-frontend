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
import Therapy from "../output/therapy.jsx";
import Report from "../output/report.jsx";
import BookAppointment from "../output/BookAppointment.jsx";

export default function Dashboard() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTherapyOpen, setIsTherapyOpen] = useState(true);

  // Theme only for sidebar + dropdown + outer background
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );
  const isDark = theme === "dark";

  const userEmail = localStorage.getItem("userEmail") || "user@example.com";
  const avatarInitial = (userEmail[0] || "U").toUpperCase();

  function handleLogout() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    setIsMenuOpen(false);
    navigate("/");
  }

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-300 relative ${
        isDark ? "bg-[#050505]" : "bg-gray-100"
      }`}
    >
      {/* Decorative background effects */}
      {isDark ? (
        <>
          {/* Stars */}
          <div className="pointer-events-none absolute top-10 left-20 w-1 h-1 bg-white rounded-full opacity-40" />
          <div className="pointer-events-none absolute top-40 left-60 w-1 h-1 bg-white rounded-full opacity-50" />
          <div className="pointer-events-none absolute top-72 left-10 w-1 h-1 bg-white rounded-full opacity-30" />
          <div className="pointer-events-none absolute top-32 left-96 w-1 h-1 bg-white rounded-full opacity-60" />
          <div className="pointer-events-none absolute top-16 right-20 w-1 h-1 bg-white rounded-full opacity-40" />
        </>
      ) : (
        <>
          {/* Soft light-theme scenery glow */}
          <div className="pointer-events-none absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-sky-200/40 to-transparent blur-2xl" />
        </>
      )}

      {/* ACTUAL LAYOUT */}
      <div className="flex min-h-screen relative z-10">
        {/* Sidebar */}
        <aside
          className={`w-64 shadow-xl p-5 flex flex-col ${
            isDark ? "bg-black text-white" : "bg-white text-gray-900"
          }`}
        >
          {/* Logo + account */}
          <div className="flex items-center justify-between mb-6 pr-1">
            <h1
              className="text-2xl font-extrabold cursor-pointer"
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
                <div
                  className={`absolute right-0 mt-2 w-56 rounded-xl shadow-lg py-2 z-50 border ${
                    isDark
                      ? "bg-black border-gray-700 text-white"
                      : "bg-white border-gray-200 text-gray-900"
                  }`}
                >
                  {/* Email */}
                  <p
                    className={`px-4 py-2 text-sm break-all border-b ${
                      isDark ? "border-gray-700" : "border-gray-200"
                    }`}
                  >
                    {userEmail}
                  </p>

                  {/* Theme toggle */}
                  <div
                    className={`px-4 py-2 flex items-center justify-between text-sm border-b ${
                      isDark ? "border-gray-700" : "border-gray-200"
                    }`}
                  >
                    <span>{isDark ? "Theme (Dark)" : "Theme (Light)"}</span>
                    <button
                      type="button"
                      onClick={toggleTheme}
                      className="relative flex items-center gap-1 text-[11px]"
                    >
                      <span>{isDark ? "Night" : "Day"}</span>
                      <div
                        className={`relative w-12 h-6 rounded-full flex items-center px-1 transition ${
                          isDark
                            ? "bg-gray-800 border border-gray-500"
                            : "bg-sky-200 border border-sky-300"
                        }`}
                      >
                        <span className="absolute left-1 text-[10px]">☀️</span>
                        <span className="absolute right-1 text-[10px]">🌙</span>
                        <div
                          className={`h-4 w-4 rounded-full bg-white shadow-md transform transition-transform ${
                            isDark ? "translate-x-6" : "translate-x-0"
                          }`}
                        />
                      </div>
                    </button>
                  </div>

                  {/* Logout */}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-opacity-80 ${
                      isDark
                        ? "text-red-400 hover:bg-gray-900"
                        : "text-red-600 hover:bg-red-50"
                    }`}
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav
            className={`flex flex-col gap-1 ${
              isDark ? "text-white" : "text-gray-700"
            }`}
          >
            {/* Therapy + submenu */}
            <div>
              <button
                type="button"
                onClick={() => setIsTherapyOpen((prev) => !prev)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-left font-medium ${
                  isDark ? "hover:bg-gray-800" : "hover:bg-gray-200"
                }`}
              >
                <span>Therapy</span>
                <span className="text-xs">
                  {isTherapyOpen ? "▾" : "▸"}
                </span>
              </button>

              {isTherapyOpen && (
                <div className="mt-1 ml-3 flex flex-col gap-1 text-sm">
                  <button
                    onClick={() => navigate("/dashboard/therapy")}
                    className={`px-3 py-2 rounded-md text-left font-semibold ${
                      isDark ? "hover:bg-gray-800" : "hover:bg-gray-200"
                    }`}
                  >
                    Therapy summary (PDF)
                  </button>

                  <div className="mt-1 text-[13px] opacity-70 px-3">
                    Inputs:
                  </div>

                  <button
                    onClick={() => navigate("/dashboard/emotion")}
                    className={`px-5 py-1.5 rounded-md text-left ${
                      isDark ? "hover:bg-gray-800" : "hover:bg-gray-200"
                    }`}
                  >
                    1. Facial Emotion
                  </button>
                  <button
                    onClick={() => navigate("/dashboard/engagement")}
                    className={`px-5 py-1.5 rounded-md text-left ${
                      isDark ? "hover:bg-gray-800" : "hover:bg-gray-200"
                    }`}
                  >
                    2. Engagement
                  </button>
                  <button
                    onClick={() => navigate("/dashboard/eeg")}
                    className={`px-5 py-1.5 rounded-md text-left ${
                      isDark ? "hover:bg-gray-800" : "hover:bg-gray-200"
                    }`}
                  >
                    3. EEG
                  </button>
                  <button
                    onClick={() => navigate("/dashboard/speech")}
                    className={`px-5 py-1.5 rounded-md text-left ${
                      isDark ? "hover:bg-gray-800" : "hover:bg-gray-200"
                    }`}
                  >
                    4. Speech Emotion
                  </button>
                  <button
                    onClick={() => navigate("/dashboard/behavior")}
                    className={`px-5 py-1.5 rounded-md text-left ${
                      isDark ? "hover:bg-gray-800" : "hover:bg-gray-200"
                    }`}
                  >
                    5. Behavior
                  </button>
                  <button
                    onClick={() => navigate("/dashboard/qchat")}
                    className={`px-5 py-1.5 rounded-md text-left ${
                      isDark ? "hover:bg-gray-800" : "hover:bg-gray-200"
                    }`}
                  >
                    6. Q-CHAT
                  </button>
                </div>
              )}
            </div>

            {/* Report */}
            <button
              onClick={() => navigate("/dashboard/report")}
              className={`mt-2 px-3 py-2 rounded-md text-left font-medium ${
                isDark ? "hover:bg-gray-800" : "hover:bg-gray-200"
              }`}
            >
              Report
            </button>

            {/* Book Appointment */}
            <button
              onClick={() => navigate("/dashboard/appointment")}
              className={`px-3 py-2 rounded-md text-left font-medium ${
                isDark ? "hover:bg-gray-800" : "hover:bg-gray-200"
              }`}
            >
              Book appointment
            </button>
          </nav>
        </aside>

        {/* Main content – pages themselves stay unchanged */}
        <main className="flex-grow p-6 overflow-y-auto">
          <Routes>
            {/* Input routes */}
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
    </div>
  );
}
