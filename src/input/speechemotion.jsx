// src/pages/dashboard/SpeechEmotion.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function SpeechEmotion() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [audioFile, setAudioFile] = useState(null);
  const [audioURL, setAudioURL] = useState(null);
  const [error, setError] = useState("");

  const bg = "bg-[#F2F8FF]";
  const card = "bg-white shadow-md rounded-2xl p-6 sm:p-8";

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => Math.max(1, s - 1));

  // Cleanup audio URL
  useEffect(() => {
    return () => {
      if (audioURL && typeof audioURL === "string") {
        URL.revokeObjectURL(audioURL);
      }
    };
  }, [audioURL]);

  // --- Handle audio upload ---
  function handleAudioUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("audio/")) {
      setError("Only audio files are allowed.");
      setAudioFile(null);
      setAudioURL(null);
      return;
    }

    if (audioURL && typeof audioURL === "string") {
      URL.revokeObjectURL(audioURL);
    }

    setError("");
    setAudioFile(file);
    setAudioURL(URL.createObjectURL(file));
  }

  // --- Confirm and go to Behavior page ---
  function handleConfirmAndNext() {
    if (!audioFile) {
      setError("Please upload a valid audio file before continuing.");
      return;
    }

    // TODO: send audioFile to backend for speech emotion analysis

    navigate("/dashboard/behavior");
  }

  return (
    <div
      className={`min-h-screen ${bg} px-4 py-8 flex justify-center relative overflow-hidden`}
    >
      {/* Soft background blobs */}
      <div className="pointer-events-none absolute -top-24 -left-16 w-72 h-72 bg-sky-200 rounded-full blur-3xl opacity-40" />
      <div className="pointer-events-none absolute -bottom-32 -right-10 w-80 h-80 bg-indigo-200 rounded-full blur-3xl opacity-30" />
      <div className="pointer-events-none absolute bottom-10 left-12 w-60 h-60 bg-blue-100 rounded-full blur-3xl opacity-40" />

      {/* Main content */}
      <div className="w-full max-w-3xl space-y-6 relative z-10">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#1C2A39] mb-1">
            Speech Emotion Input
          </h1>
          <p className="text-sm text-[#50657A]">
            We’ll use a short audio clip of speech to understand emotional tone.
          </p>
          <p className="text-xs text-[#7A8CA0] mt-1">Step {step} of 3</p>
        </div>

        {/* Step indicator */}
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

        {/* ---------------- STEP 1 ---------------- */}
        {step === 1 && (
          <div className={card}>
            <h2 className="text-xl font-semibold text-[#1C2A39] mb-3">
              What kind of audio do we need?
            </h2>

            <p className="text-sm text-[#50657A] mb-4">
              This step listens to a short speech recording to detect emotional
              patterns like calm, happy, sad, or stressed.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="bg-[#F7FBFF] rounded-xl p-4">
                <h3 className="font-medium text-[#1C2A39] mb-2">
                  Audio guidelines
                </h3>
                <ul className="list-disc list-inside text-[#50657A] space-y-1">
                  <li>Clear voice (minimal background noise)</li>
                  <li>Length: around 5–20 seconds</li>
                  <li>Only one main speaker</li>
                </ul>
              </div>

              <div className="bg-[#F7FBFF] rounded-xl p-4">
                <h3 className="font-medium text-[#1C2A39] mb-2">
                  Content examples
                </h3>
                <ul className="list-disc list-inside text-[#50657A] space-y-1">
                  <li>Reading a simple sentence</li>
                  <li>Answering a small question</li>
                  <li>Describing how they feel</li>
                </ul>
              </div>
            </div>

            <p className="text-xs text-[#7A8CA0] mt-4">
              Normal speaking is enough. There is no need to act or force emotions.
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

        {/* ---------------- STEP 2 ---------------- */}
        {step === 2 && (
          <div className={card}>
            <h2 className="text-xl font-semibold text-[#1C2A39] mb-4">
              Upload speech audio
            </h2>

            <p className="text-sm text-[#50657A] mb-4">
              Upload a short audio clip of speech. Formats like WAV, MP3, M4A are
              supported, but WAV is recommended for best quality.
            </p>

            {/* Requirements box */}
            <div className="bg-[#F7FBFF] rounded-xl p-4 border border-[#D7E8FA] mb-6">
              <h3 className="text-sm font-semibold text-[#1C2A39] mb-2">
                Audio requirements
              </h3>
              <ul className="list-disc list-inside text-[#50657A] text-sm space-y-1">
                <li>File type: WAV, MP3, M4A, or other standard audio</li>
                <li>Duration: ideally 5–20 seconds</li>
                <li>Try to avoid loud background noise</li>
                <li>Speech should be audible and understandable</li>
              </ul>
              <p className="text-xs text-[#7A8CA0] mt-3">
                Example: <code>voice_sample_01.wav</code>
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
              <span className="mb-1 font-medium">Click to upload an audio file</span>
              <span className="text-xs text-[#7A8CA0]">
                Recommended: .wav • 5–20 seconds
              </span>
              <input
                type="file"
                accept="audio/*"
                className="hidden"
                onChange={handleAudioUpload}
              />
            </label>

            {audioFile && (
              <p className="text-xs text-[#50657A] mt-2">
                Selected file: <strong>{audioFile.name}</strong>
              </p>
            )}

            {error && (
              <p className="text-sm text-red-600 mt-3">
                {error}
              </p>
            )}

            <div className="flex justify-between mt-6">
              <button
                onClick={prevStep}
                className="px-4 py-2 border border-[#A7C7E7] rounded-lg text-sm text-[#1C2A39] hover:bg-[#F7FBFF]"
              >
                ← Back
              </button>

              <button
                onClick={() => {
                  if (!audioFile) {
                    setError("Please upload an audio file before continuing.");
                    return;
                  }
                  setError("");
                  nextStep();
                }}
                className="px-5 py-2 bg-[#4A6FA5] text-white rounded-lg text-sm hover:bg-[#3E5E8A]"
              >
                Continue to preview →
              </button>
            </div>
          </div>
        )}

        {/* ---------------- STEP 3 ---------------- */}
        {step === 3 && (
          <div className={card}>
            <h2 className="text-xl font-semibold text-[#1C2A39] mb-4">
              Listen to your audio
            </h2>

            <p className="text-sm text-[#50657A] mb-3">
              Please play the audio once to make sure it is clear and comfortable.
            </p>

            <div className="bg-[#F7FBFF] rounded-xl p-4 mb-4">
              {audioURL ? (
                <audio controls className="w-full">
                  <source src={audioURL} />
                  Your browser does not support the audio element.
                </audio>
              ) : (
                <p className="text-xs text-[#7A8CA0]">
                  No audio selected. Go back and upload a file.
                </p>
              )}
            </div>

            <ul className="list-disc list-inside text-xs text-[#50657A] space-y-1 mb-4">
              <li>The voice is clear and easy to hear.</li>
              <li>Background noise is not too loud.</li>
              <li>The clip contains mostly speech.</li>
            </ul>

            {error && (
              <p className="text-sm text-red-600 mb-2">
                {error}
              </p>
            )}

            <div className="flex justify-between mt-3">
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
                Looks good → Behavior input
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
