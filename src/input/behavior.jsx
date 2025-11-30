// src/pages/dashboard/Behavior.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Behavior() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [videoFile, setVideoFile] = useState(null);
  const [previewURL, setPreviewURL] = useState(null);
  const [error, setError] = useState("");

  const bg = "bg-[#F2F8FF]";
  const card = "bg-white shadow-md rounded-2xl p-6 sm:p-8";

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => Math.max(1, s - 1));

  // Clean preview URL
  useEffect(() => {
    return () => {
      if (previewURL) URL.revokeObjectURL(previewURL);
    };
  }, [previewURL]);

  // Handle video upload
  function handleVideoUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("video/")) {
      setError("Only video files are allowed.");
      setVideoFile(null);
      setPreviewURL(null);
      return;
    }

    if (previewURL) URL.revokeObjectURL(previewURL);

    setVideoFile(file);
    setPreviewURL(URL.createObjectURL(file));
    setError("");
  }

  // Final step
  function handleConfirmAndNext() {
    if (!videoFile) {
      setError("Please upload a behavior video.");
      return;
    }

    navigate("/dashboard/qchat");
  }

  return (
    <div
      className={`min-h-screen ${bg} px-4 py-8 flex justify-center relative overflow-hidden`}
    >
      {/* Background blobs */}
      <div className="pointer-events-none absolute -top-24 -left-16 w-72 h-72 bg-sky-200 rounded-full blur-3xl opacity-40"></div>
      <div className="pointer-events-none absolute -bottom-32 -right-10 w-80 h-80 bg-indigo-200 rounded-full blur-3xl opacity-30"></div>
      <div className="pointer-events-none absolute bottom-10 left-12 w-60 h-60 bg-blue-100 rounded-full blur-3xl opacity-40"></div>

      <div className="w-full max-w-3xl space-y-6 relative z-10">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#1C2A39] mb-1">
            Behavior Analysis Input
          </h1>
          <p className="text-sm text-[#50657A]">
            Upload a short clip to analyze behavioral patterns.
          </p>
          <p className="text-xs text-[#7A8CA0] mt-1">Step {step} of 3</p>
        </div>

        {/* Step dots */}
        <div className="flex justify-center gap-2 mb-2">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className={`h-2 w-8 rounded-full ${
                step >= n ? "bg-[#4A6FA5]" : "bg-[#A7C7E7]"
              }`}
            />
          ))}
        </div>

        {/* --------------- STEP 1 --------------- */}
        {step === 1 && (
          <div className={card}>
            <h2 className="text-xl font-semibold text-[#1C2A39] mb-3">
              What kind of behavior video do we need?
            </h2>

            <p className="text-sm text-[#50657A] mb-4">
              This step analyzes natural behavior to estimate patterns like
              responsiveness, eye contact, and repetitive motions.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="bg-[#F7FBFF] rounded-xl p-4">
                <h3 className="font-medium mb-2 text-[#1C2A39]">
                  Video guidelines
                </h3>
                <ul className="list-disc list-inside text-[#50657A] space-y-1">
                  <li>10–40 second clip</li>
                  <li>Child performing natural activity</li>
                  <li>Face and hands visible if possible</li>
                </ul>
              </div>

              <div className="bg-[#F7FBFF] rounded-xl p-4">
                <h3 className="font-medium mb-2 text-[#1C2A39]">
                  What we look for
                </h3>
                <ul className="list-disc list-inside text-[#50657A] space-y-1">
                  <li>Repetitive movements</li>
                  <li>Eye contact patterns</li>
                  <li>Social responsiveness</li>
                  <li>Self-stimulatory behavior</li>
                </ul>
              </div>
            </div>

            <p className="text-xs text-[#7A8CA0] mt-4">
              This helps understand behavioral cues — it is not a diagnosis.
            </p>

            <div className="flex justify-end mt-5">
              <button
                onClick={nextStep}
                className="px-5 py-2 bg-[#4A6FA5] text-white rounded-lg text-sm hover:bg-[#3E5E8A]"
              >
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* --------------- STEP 2 --------------- */}
        {step === 2 && (
          <div className={card}>
            <h2 className="text-xl font-semibold text-[#1C2A39] mb-4">
              Upload behavior video
            </h2>

            <p className="text-sm text-[#50657A] mb-4">
              Choose a recording that captures natural behavior clearly.
            </p>

            {/* Requirements box */}
            <div className="bg-[#F7FBFF] rounded-xl p-4 border border-[#D7E8FA] mb-6">
              <h3 className="text-sm font-semibold text-[#1C2A39] mb-2">
                Requirements
              </h3>

              <ul className="list-disc list-inside text-[#50657A] text-sm space-y-1">
                <li>Formats: MP4, WebM, MOV</li>
                <li>Camera should be stable</li>
                <li>Child should be in frame</li>
                <li>Natural actions — no instructions needed</li>
              </ul>

              <p className="text-xs text-[#7A8CA0] mt-3">
                Example: <code>behavior_clip_01.mp4</code>
              </p>
            </div>

            {/* Upload box */}
            <label
              className="
                w-full min-h-[130px]
                border-2 border-dashed border-[#A7C7E7]
                rounded-xl
                flex flex-col items-center justify-center
                px-4 py-4
                text-center text-sm text-[#50657A]
                cursor-pointer
                hover:border-[#4A6FA5] hover:bg-[#F7FBFF]
                transition
              "
            >
              <span className="mb-1 font-medium">Click to upload behavior video</span>
              <span className="text-xs text-[#7A8CA0]">
                MP4 / WebM / MOV • 10–40 seconds
              </span>
              <input
                type="file"
                accept="video/*"
                className="hidden"
                onChange={handleVideoUpload}
              />
            </label>

            {videoFile && (
              <p className="text-xs text-[#50657A] mt-2">
                Selected file: <strong>{videoFile.name}</strong>
              </p>
            )}

            {error && <p className="text-sm text-red-600 mt-3">{error}</p>}

            <div className="flex justify-between mt-6">
              <button
                onClick={prevStep}
                className="px-4 py-2 border border-[#A7C7E7] rounded-lg text-sm text-[#1C2A39] hover:bg-[#F7FBFF]"
              >
                ← Back
              </button>

              <button
                onClick={() => {
                  if (!videoFile) {
                    setError("Please upload a behavior video before continuing.");
                    return;
                  }
                  nextStep();
                }}
                className="px-5 py-2 bg-[#4A6FA5] text-white rounded-lg text-sm hover:bg-[#3E5E8A]"
              >
                Continue to preview →
              </button>
            </div>
          </div>
        )}

        {/* --------------- STEP 3 --------------- */}
        {step === 3 && (
          <div className={card}>
            <h2 className="text-xl font-semibold text-[#1C2A39] mb-4">
              Preview your video
            </h2>

            <p className="text-sm text-[#50657A] mb-3">
              Make sure the behavior is clearly visible.
            </p>

            <div className="bg-[#F7FBFF] rounded-xl p-3 mb-4">
              {previewURL ? (
                <video
                  src={previewURL}
                  controls
                  className="rounded-lg w-full max-h-80 shadow-sm"
                />
              ) : (
                <p className="text-xs text-[#7A8CA0]">
                  No video selected. Go back and upload one.
                </p>
              )}
            </div>

            <ul className="list-disc list-inside text-xs text-[#50657A] space-y-1 mb-4">
              <li>Child stays in frame</li>
              <li>Behavior is visible</li>
              <li>Video is not too dark</li>
              <li>Not extremely shaky</li>
            </ul>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <div className="flex justify-between mt-4">
              <button
                onClick={prevStep}
                className="px-4 py-2 border border-[#A7C7E7] rounded-lg text-sm text-[#1C2A39] hover:bg-[#F7FBFF]"
              >
                ← Back
              </button>

              <button
                onClick={handleConfirmAndNext}
                className="px-5 py-2 bg-[#4A6FA5] text-white rounded-lg text-sm hover:bg-[#3E5E8A]"
              >
                Looks good → Q-CHAT
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
