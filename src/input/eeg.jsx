// src/pages/dashboard/EEG.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function EEG() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [csvFile, setCsvFile] = useState(null);
  const [error, setError] = useState("");
  const [previewRows, setPreviewRows] = useState([]);
  const [previewHeader, setPreviewHeader] = useState([]);

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => Math.max(1, s - 1));

  const bg = "bg-[#F2F8FF]";
  const card = "bg-white shadow-md rounded-2xl p-6 sm:p-8";

  // --- Handle CSV upload ---
  function handleCsvUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".csv")) {
      setError("Only .csv EEG files are allowed.");
      setCsvFile(null);
      setPreviewHeader([]);
      setPreviewRows([]);
      return;
    }

    setError("");
    setCsvFile(file);

    // Read preview
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target.result;
      const lines = text.split(/\r?\n/).filter((l) => l.trim() !== "");

      if (lines.length === 0) {
        setError("The file seems to be empty.");
        return;
      }

      const header = lines[0].split(",").map((v) => v.trim());
      const rows = lines.slice(1, 6).map((line) =>
        line.split(",").map((v) => v.trim())
      );

      setPreviewHeader(header);
      setPreviewRows(rows);
    };

    reader.readAsText(file);
  }

  // --- Confirm and navigate ---
  function handleConfirmAndNext() {
    if (!csvFile) {
      setError("Please upload a valid EEG CSV file.");
      return;
    }
    navigate("/dashboard/speech");
  }

  return (
    <div className={`min-h-screen ${bg} px-4 py-8 flex justify-center relative overflow-hidden`}>
      {/* Decorative background blobs */}
      <div className="pointer-events-none absolute -top-24 -left-16 w-72 h-72 bg-sky-200 rounded-full blur-3xl opacity-40" />
      <div className="pointer-events-none absolute -bottom-32 -right-10 w-80 h-80 bg-indigo-200 rounded-full blur-3xl opacity-30" />
      <div className="pointer-events-none absolute bottom-10 left-12 w-60 h-60 bg-blue-100 rounded-full blur-3xl opacity-40" />

      <div className="w-full max-w-3xl space-y-6 relative z-10">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#1C2A39] mb-1">EEG Stress & Attention Input</h1>
          <p className="text-sm text-[#50657A]">
            Upload an EEG CSV file to analyze stress, attention, and relaxation.
          </p>
          <p className="text-xs text-[#7A8CA0] mt-1">Step {step} of 3</p>
        </div>

        {/* Step dots */}
        <div className="flex justify-center gap-2 mb-2">
          {[1, 2, 3].map((n) => (
            <div key={n} className={`h-2 w-8 rounded-full ${step >= n ? "bg-[#4A6FA5]" : "bg-[#A7C7E7]"}`} />
          ))}
        </div>

        {/* ---------------- STEP 1 ---------------- */}
        {step === 1 && (
          <div className={card}>
            <h2 className="text-xl font-semibold text-[#1C2A39] mb-3">What type of EEG file do we need?</h2>

            <p className="text-sm text-[#50657A] mb-4">
              This tool reads EEG data recorded from headsets or research sensors.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="bg-[#F7FBFF] rounded-xl p-4">
                <h3 className="font-medium mb-2 text-[#1C2A39]">Correct file format</h3>
                <ul className="list-disc list-inside text-[#50657A] space-y-1">
                  <li>File type: <strong>.csv</strong></li>
                  <li>First row: column names</li>
                  <li>At least 8–32 EEG channels</li>
                </ul>
              </div>

              <div className="bg-[#F7FBFF] rounded-xl p-4">
                <h3 className="font-medium mb-2 text-[#1C2A39]">Common structure</h3>
                <ul className="list-disc list-inside text-[#50657A] space-y-1">
                  <li><strong>time</strong> (ms or seconds)</li>
                  <li><strong>ch1, ch2, ch3, …</strong></li>
                  <li>No empty or corrupted rows</li>
                </ul>
              </div>
            </div>

            <p className="text-xs text-[#7A8CA0] mt-4">
              Even short EEG recordings (~5–30 seconds) are enough for stress & attention estimation.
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
            <h2 className="text-xl font-semibold text-[#1C2A39] mb-4">Upload your EEG file</h2>

            <p className="text-sm text-[#50657A] mb-4">
              Use the panel below to understand what your EEG CSV must contain.
            </p>

            {/* Requirements box — replaces webcam box */}
            <div className="bg-[#F7FBFF] rounded-xl p-4 border border-[#D7E8FA] mb-6">
              <h3 className="text-[#1C2A39] font-semibold mb-2 text-sm">
                Required structure of your CSV
              </h3>

              <ul className="list-disc list-inside text-[#50657A] text-sm space-y-1">
                <li><strong>First row</strong>: header (column names)</li>
                <li>
                  <strong>Column 1:</strong> <code>time</code> or <code>timestamp</code>
                </li>
                <li>
                  <strong>Columns 2–N:</strong> EEG channels (<code>ch1, ch2, …</code>)
                </li>
                <li>Values should be numeric (no text rows)</li>
                <li>No merged cells or missing columns</li>
              </ul>

              <p className="text-xs text-[#7A8CA0] mt-3">
                Example header: <code>time,ch1,ch2,ch3,ch4,...</code>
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
              <span className="mb-1 font-medium">Click to upload EEG CSV</span>
              <span className="text-xs text-[#7A8CA0]">Example: eeg_recording_01.csv</span>
              <input type="file" accept=".csv" className="hidden" onChange={handleCsvUpload} />
            </label>

            {csvFile && (
              <p className="text-xs text-[#50657A] mt-2">
                Selected file: <strong>{csvFile.name}</strong>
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
                  if (!csvFile) {
                    setError("Please upload a .csv EEG file before continuing.");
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

        {/* ---------------- STEP 3 ---------------- */}
        {step === 3 && (
          <div className={card}>
            <h2 className="text-xl font-semibold text-[#1C2A39] mb-4">Preview EEG CSV</h2>

            <p className="text-sm text-[#50657A] mb-4">
              Here are the first few rows from your file. Make sure the structure looks correct.
            </p>

            <div className="bg-[#F7FBFF] rounded-xl p-3 mb-4 overflow-auto">
              {previewHeader.length > 0 ? (
                <table className="min-w-full text-xs text-left text-[#50657A]">
                  <thead>
                    <tr>
                      {previewHeader.map((h, i) => (
                        <th key={i} className="px-2 py-1 font-semibold border-b border-[#D3E3F5]">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {previewRows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {previewHeader.map((_, cIdx) => (
                          <td key={cIdx} className="px-2 py-1 border-b border-[#E1EDFA]">
                            {row[cIdx] ?? ""}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="text-xs text-[#7A8CA0]">
                  No preview available. Try uploading again.
                </p>
              )}
            </div>

            <ul className="list-disc list-inside text-xs text-[#50657A] space-y-1 mb-4">
              <li>The first row should contain column names.</li>
              <li>The values should be numeric — no “NaN” or text labels.</li>
              <li>Channels must be in separate columns (not merged).</li>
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
                Looks good → Speech input
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
