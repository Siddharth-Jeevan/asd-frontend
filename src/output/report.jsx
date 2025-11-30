// src/pages/dashboard/Report.jsx
import React, { useEffect, useState } from "react";

export default function Report() {
  const [pdfUrl, setPdfUrl] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("finalReportPdfUrl");
    if (stored) {
      setPdfUrl(stored);
    }
  }, []);

  const hasPdf = Boolean(pdfUrl);

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl p-6 sm:p-8 space-y-6">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#0c3c46]">
              Final Report
            </h1>
            <p className="text-sm text-[#2a6d73] mt-1">
              Full evaluation summary across emotion, EEG, behavior, and screening.
            </p>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-2 text-xs text-[#2a6d73]">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#bfe5e0] px-3 py-1 border border-[#9fd2ca]">
              <span
                className={`h-2 w-2 rounded-full ${
                  hasPdf ? "bg-emerald-500" : "bg-amber-500"
                }`}
              ></span>
              {hasPdf ? "Report ready" : "Awaiting PDF"}
            </span>
            <span>Preview and download your final clinical-style report.</span>
          </div>
        </header>

        {/* Content grid */}
        <div className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-6">
          {/* PDF preview */}
          <section className="bg-[#eef7f6] border border-[#c9e7e3] rounded-2xl shadow-md p-5 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-[#0c3c46]">
                Report PDF preview
              </h2>
              <span
                className={`text-[11px] px-2 py-1 rounded-full border ${
                  hasPdf
                    ? "bg-emerald-500/10 text-emerald-700 border-emerald-400"
                    : "bg-amber-500/10 text-amber-700 border-amber-400"
                }`}
              >
                {hasPdf ? "Generated" : "Waiting"}
              </span>
            </div>

            <div className="relative flex-1 min-h-[330px] sm:min-h-[420px] rounded-xl overflow-hidden bg-white border border-[#c9e7e3]">
              {hasPdf ? (
                <iframe src={pdfUrl} title="Report PDF" className="w-full h-full" />
              ) : (
                <div className="h-full w-full flex flex-col items-center justify-center text-center px-6">
                  <p className="text-sm text-[#0c3c46] mb-2">
                    Your report is not yet available.
                  </p>
                  <p className="text-xs text-[#2a6d73]">
                    Once generated, it will appear here for preview.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <p className="text-xs text-[#2a6d73]">
                Open in a new tab for full resolution.
              </p>

              {hasPdf ? (
                <div className="flex gap-2">
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-[#0c3c46] text-xs font-medium text-white hover:bg-[#0a3039]"
                  >
                    Open in new tab
                  </a>
                  <a
                    href={pdfUrl}
                    download
                    className="px-4 py-2 rounded-lg bg-emerald-500 text-xs font-medium text-white hover:bg-emerald-600"
                  >
                    Download PDF
                  </a>
                </div>
              ) : (
                <button
                  disabled
                  className="px-4 py-2 rounded-lg bg-[#aacfc9] text-xs font-medium text-white cursor-not-allowed"
                >
                  Download PDF (not ready)
                </button>
              )}
            </div>
          </section>

          {/* Info panel */}
          <aside className="bg-[#eef7f6] border border-[#c9e7e3] rounded-2xl p-5 flex flex-col gap-4 shadow-md">
            <h3 className="text-sm font-semibold text-[#0c3c46]">
              What this final report includes
            </h3>

            <ul className="space-y-2 text-xs text-[#2a6d73]">
              <li>• Facial emotion timeline & emotional stability analysis.</li>
              <li>• Engagement pattern insights over video duration.</li>
              <li>• EEG markers for stress, focus & relaxation balance.</li>
              <li>• Speech tone emotional cues & voice modulation insights.</li>
              <li>• Behavioral markers such as eye contact & repetitive movement.</li>
              <li>• Q-CHAT screening interpretation & developmental indicators.</li>
              <li>• Consolidated ASD assistance recommendations.</li>
            </ul>

            <div className="mt-3 border-t border-[#c9e7e3] pt-3">
              <p className="text-[11px] text-[#2a6d73]">
                Save this report for clinical follow-ups or consultations.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
