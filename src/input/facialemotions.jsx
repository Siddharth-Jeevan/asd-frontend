// src/pages/dashboard/FacialEmotion.jsx
import React, { useRef, useState, useEffect } from "react";
import Webcam from "react-webcam";
import { useNavigate } from "react-router-dom";

export default function FacialEmotion() {
  const navigate = useNavigate();
  const webcamRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const [step, setStep] = useState(1);
  const [videoFile, setVideoFile] = useState(null);     // File or Blob
  const [previewURL, setPreviewURL] = useState(null);   // For video preview
  const [error, setError] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(20);

  // Cleanup preview URL on unmount
  useEffect(() => {
    return () => {
      if (previewURL && typeof previewURL === "string") {
        URL.revokeObjectURL(previewURL);
      }
    };
  }, [previewURL]);

  // Recording countdown
  useEffect(() => {
    if (!isRecording) return;

    if (secondsLeft <= 0) {
      stopRecording();
      return;
    }

    const timer = setTimeout(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [isRecording, secondsLeft]);

  // ---------------- Step navigation ----------------
  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => Math.max(1, s - 1));

  // ---------------- File upload ----------------
  function handleVideoUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("video/")) {
      setError("Only video files are allowed.");
      setVideoFile(null);
      return;
    }

    if (previewURL && typeof previewURL === "string") {
      URL.revokeObjectURL(previewURL);
    }

    setError("");
    setVideoFile(file);
    setPreviewURL(URL.createObjectURL(file));
  }

  // ---------------- Webcam recording (20s) ----------------
  async function startRecording() {
    try {
      setError("");

      if (typeof MediaRecorder === "undefined") {
        setError("Recording is not supported in this browser.");
        return;
      }

      if (!webcamRef.current || !webcamRef.current.stream) {
        setError("Please allow camera access in your browser.");
        return;
      }

      // Reset any existing preview
      if (previewURL && typeof previewURL === "string") {
        URL.revokeObjectURL(previewURL);
        setPreviewURL(null);
      }
      setVideoFile(null);

      chunksRef.current = [];
      const stream = webcamRef.current.stream;
      const mediaRecorder = new MediaRecorder(stream, { mimeType: "video/webm" });

      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "video/webm" });
        const url = URL.createObjectURL(blob);
        setVideoFile(blob);
        setPreviewURL(url);
        setIsRecording(false);
        setSecondsLeft(20);
      };

      mediaRecorder.start();
      setIsRecording(true);
      setSecondsLeft(20);
    } catch (err) {
      console.error(err);
      setError("Could not start recording. Check camera permissions.");
    }
  }

  function stopRecording() {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    } else {
      setIsRecording(false);
      setSecondsLeft(20);
    }
  }

  // ---------------- Final confirm → go to next input page ----------------
  function handleConfirmAndNext() {
    if (!videoFile) {
      setError("Please provide a video before continuing.");
      return;
    }

    // TODO: send `videoFile` to backend here if needed

    navigate("/dashboard/engagement"); // next input page
  }

  // ---------------- Styling helpers ----------------
  const bg = "bg-[#F2F8FF]"; // soft blue
  const card = "bg-white shadow-md rounded-2xl p-6 sm:p-8";

  return (
    <div
      className={`min-h-screen ${bg} px-4 py-8 flex justify-center relative overflow-hidden`}
    >
      {/* Soothing background blobs */}
      <div className="pointer-events-none absolute -top-24 -left-16 w-72 h-72 bg-sky-200 rounded-full blur-3xl opacity-40" />
      <div className="pointer-events-none absolute -bottom-32 -right-10 w-80 h-80 bg-indigo-200 rounded-full blur-3xl opacity-30" />
      <div className="pointer-events-none absolute bottom-10 left-12 w-60 h-60 bg-blue-100 rounded-full blur-3xl opacity-40" />

      {/* Main content card */}
      <div className="w-full max-w-3xl space-y-6 relative z-10">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#1C2A39] mb-1">
            Facial Emotion Detection
          </h1>
          <p className="text-sm text-[#50657A]">
            We’ll use a short face video to understand emotional cues.
          </p>
          <p className="text-xs text-[#7A8CA0] mt-1">Step {step} of 3</p>
        </div>

        {/* Step indicator */}
        <div className="flex justify-center gap-2 mb-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 w-8 rounded-full ${
                s <= step ? "bg-[#4A6FA5]" : "bg-[#A7C7E7]"
              }`}
            />
          ))}
        </div>

        {/* STEP CONTENT */}
        {step === 1 && (
          <div className={card}>
            <h2 className="text-xl font-semibold text-[#1C2A39] mb-3">
              Before we begin
            </h2>
            <p className="text-sm text-[#50657A] mb-4">
              This step uses a short video of the face. There are no right or wrong
              emotions. It only helps us understand the current state.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="bg-[#F7FBFF] rounded-xl p-4">
                <h3 className="font-medium text-[#1C2A39] mb-2">
                  Compatible videos
                </h3>
                <ul className="list-disc list-inside text-[#50657A] space-y-1">
                  <li>MP4, WebM, MOV formats</li>
                  <li>Length ~10–30 seconds</li>
                  <li>Face clearly visible</li>
                </ul>
              </div>

              <div className="bg-[#F7FBFF] rounded-xl p-4">
                <h3 className="font-medium text-[#1C2A39] mb-2">
                  Camera positioning
                </h3>
                <ul className="list-disc list-inside text-[#50657A] space-y-1">
                  <li>Sit in the center of the frame</li>
                  <li>Good lighting on the face</li>
                  <li>Look at the camera naturally</li>
                </ul>
              </div>
            </div>

            <p className="text-xs text-[#7A8CA0] mt-4">
              If at any point this feels uncomfortable, you can pause and continue later.
            </p>

            <div className="flex justify-end mt-5">
              <button
                onClick={nextStep}
                className="px-5 py-2 rounded-lg bg-[#4A6FA5] text-white text-sm font-medium hover:bg-[#3E5E8A] transition"
              >
                Continue →
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className={card}>
            <h2 className="text-xl font-semibold text-[#1C2A39] mb-4">
              Provide a face video
            </h2>

            <p className="text-sm text-[#50657A] mb-4">
              You can upload an existing video or record a new one with your camera.
              The camera will record for about 20 seconds.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {/* Upload section */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-[#1C2A39]">
                  Upload video file
                </h3>

                <label
                  className="
                    w-full min-h-[140px]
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
                  <span className="mb-1 font-medium">Click to choose a video</span>
                  <span className="text-xs text-[#7A8CA0]">
                    MP4, WebM, MOV • 10–30 seconds
                  </span>
                  <input
                    type="file"
                    accept="video/*"
                    className="hidden"
                    onChange={handleVideoUpload}
                  />
                </label>

                {videoFile && !isRecording && (
                  <p className="text-xs text-[#50657A]">
                    A video has been selected. You can preview it in the next step.
                  </p>
                )}
              </div>

              {/* Camera section */}
              <div className="space-y-3 flex flex-col items-center">
                <h3 className="text-sm font-medium text-[#1C2A39]">
                  Record using camera
                </h3>
                <div className="rounded-xl overflow-hidden shadow-md bg-black w-full max-w-xs aspect-video flex items-center justify-center">
                  <Webcam
                    audio={false}
                    ref={webcamRef}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col items-center gap-2">
                  <button
                    type="button"
                    onClick={isRecording ? stopRecording : startRecording}
                    className={`px-4 py-2 rounded-lg text-sm font-medium text-white transition ${
                      isRecording ? "bg-red-500 hover:bg-red-600" : "bg-[#4A6FA5] hover:bg-[#3E5E8A]"
                    }`}
                  >
                    {isRecording ? "Stop recording" : "Start 20s recording"}
                  </button>
                  <p className="text-xs text-[#7A8CA0]">
                    {isRecording
                      ? `Recording… ${secondsLeft}s left`
                      : "Recording length: ~20 seconds"}
                  </p>
                </div>
              </div>
            </div>

            {error && (
              <p className="text-sm text-red-600 mt-3">
                {error}
              </p>
            )}

            <div className="flex justify-between mt-6">
              <button
                onClick={prevStep}
                className="px-4 py-2 rounded-lg border border-[#A7C7E7] text-[#1C2A39] text-sm hover:bg-[#F7FBFF]"
              >
                ← Back
              </button>
              <button
                onClick={() => {
                  if (!videoFile) {
                    setError("Please upload or record a video before continuing.");
                    return;
                  }
                  setError("");
                  nextStep();
                }}
                className="px-5 py-2 rounded-lg bg-[#4A6FA5] text-white text-sm font-medium hover:bg-[#3E5E8A] transition"
              >
                Continue to preview →
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className={card}>
            <h2 className="text-xl font-semibold text-[#1C2A39] mb-4">
              Preview your video
            </h2>
            <p className="text-sm text-[#50657A] mb-3">
              Please check that the face is visible and the video feels okay.
            </p>

            <div className="bg-[#F7FBFF] rounded-xl p-3 mb-4">
              {previewURL ? (
                <video
                  src={previewURL}
                  controls
                  className="rounded-lg w-full max-h-80 shadow-sm"
                />
              ) : (
                <p className="text-sm text-red-600">
                  No video available. Go back and upload or record one.
                </p>
              )}
            </div>

            <ul className="list-disc list-inside text-xs text-[#50657A] space-y-1 mb-4">
              <li>Face is centred and mostly visible</li>
              <li>Lighting is not too dark or too bright</li>
              <li>Video is not extremely shaky</li>
            </ul>

            {error && (
              <p className="text-sm text-red-600 mb-2">
                {error}
              </p>
            )}

            <div className="flex justify-between mt-3">
              <button
                onClick={prevStep}
                className="px-4 py-2 rounded-lg border border-[#A7C7E7] text-[#1C2A39] text-sm hover:bg-[#F7FBFF]"
              >
                ← Back to change video
              </button>
              <button
                onClick={handleConfirmAndNext}
                className="px-5 py-2 rounded-lg bg-[#4A6FA5] text-white text-sm font-medium hover:bg-[#3E5E8A] transition"
              >
                Looks good → Next input
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
