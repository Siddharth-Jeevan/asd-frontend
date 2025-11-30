// src/pages/output/therapy.jsx
import React, { useEffect, useState } from "react";

export default function Therapy() {
  const [pdfUrl, setPdfUrl] = useState(null);

  useEffect(() => {
    // 🔹 Read PDF URL from localStorage (or set it manually for now)
    const stored = localStorage.getItem("therapyPdfUrl");
    if (stored) {
      setPdfUrl(stored);
    } else {
      // For now you can hardcode a test URL or leave it null
      // setPdfUrl("/sample-therapy.pdf");
    }
  }, []);

  const hasPdf = Boolean(pdfUrl);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4 flex justify-center">
      <div className="w-full max-w-5xl space-y-6">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-50">
              Therapy plan
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Personalized suggestions based on facial emotion, engagement, EEG, speech, behavior, and Q-CHAT inputs.
            </p>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-2 text-xs text-slate-400">
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1">
              <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
              Therapy plan ready
            </span>
            <span>Preview the PDF and download a copy for your records.</span>
          </div>
        </header>

        {/* Main content: Preview card + side info */}
        <div className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-6">
          {/* PDF preview card */}
          <section className="bg-slate-900/80 border border-slate-800 rounded-2xl shadow-2xl shadow-black/40 p-4 sm:p-5 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-slate-100">
                Therapy PDF preview
              </h2>
              {hasPdf ? (
                <span className="text-[11px] px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/40">
                  Generated
                </span>
              ) : (
                <span className="text-[11px] px-2 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/40">
                  Waiting for PDF
                </span>
              )}
            </div>

            <div className="relative flex-1 min-h-[320px] sm:min-h-[420px] rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
              {hasPdf ? (
                <iframe
                  title="Therapy plan PDF"
                  src={pdfUrl}
                  className="w-full h-full"
                />
              ) : (
                <div className="h-full w-full flex flex-col items-center justify-center text-center px-6">
                  <p className="text-sm text-slate-300 mb-2">
                    Therapy PDF is not available yet.
                  </p>
                  <p className="text-xs text-slate-500">
                    Once all inputs are processed and the therapy plan is generated,
                    it will appear here automatically.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <p className="text-xs text-slate-400">
                If the preview looks blurry, you can open or download the PDF for a
                clearer view.
              </p>

              {hasPdf ? (
                <div className="flex gap-2">
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-slate-800 text-xs font-medium text-slate-100 hover:bg-slate-700 border border-slate-600"
                  >
                    Open in new tab
                  </a>
                  <a
                    href={pdfUrl}
                    download
                    className="px-4 py-2 rounded-lg bg-emerald-500 text-xs font-medium text-slate-950 hover:bg-emerald-400"
                  >
                    Download PDF
                  </a>
                </div>
              ) : (
                <button
                  disabled
                  className="px-4 py-2 rounded-lg bg-slate-800/50 text-xs font-medium text-slate-500 cursor-not-allowed border border-slate-700/70"
                >
                  Download PDF (not ready)
                </button>
              )}
            </div>
          </section>

          {/* Side info / summary */}
          <aside className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-slate-100">
              What this therapy plan includes
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                • Emotion patterns from{" "}
                <span className="font-medium">facial expressions</span> and{" "}
                <span className="font-medium">speech tone</span>.
              </li>
              <li>
                • <span className="font-medium">Stress, attention,</span> and{" "}
                <span className="font-medium">relaxation levels</span> from EEG data.
              </li>
              <li>
                • Behavioral observations:{" "}
                <span className="font-medium">repetitive movements</span>,{" "}
                <span className="font-medium">eye contact</span>, and{" "}
                <span className="font-medium">responsiveness</span>.
              </li>
              <li>
                • Risk estimation from{" "}
                <span className="font-medium">Q-CHAT screening</span>.
              </li>
              <li>
                • Daily / weekly{" "}
                <span className="font-medium">personalized therapy suggestions</span>{" "}
                (activities, routines, and calming strategies).
              </li>
            </ul>

            <div className="mt-2 border-t border-slate-800 pt-3">
              <p className="text-[11px] text-slate-400 mb-1">
                For clinical decisions, always review this plan together with a
                qualified professional.
              </p>
              <button
                onClick={() => {
                  // Navigate to booking if needed
                  window.location.href = "/dashboard/appointment";
                }}
                className="mt-2 w-full text-xs px-3 py-2 rounded-lg bg-slate-800 text-slate-100 hover:bg-slate-700 border border-slate-700"
              >
                Talk to a doctor about this plan
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
