"use client";

import { useState } from "react";

export function RoadmapSection() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="flex flex-col items-center justify-center">
      {/* Minimized Phase 1 Roadmap Section */}
      <div className="bg-black/30 backdrop-blur-lg border border-emerald-500/50 rounded-3xl p-6 max-w-6xl w-full glow-box">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Phase 1 Image as thumbnail */}
          <div className="flex items-center gap-4">
            <img
              src="https://ucarecdn.com/8dddecdb-d319-4fa9-9c97-3c79af56da10/-/format/auto/"
              alt="Phase 1"
              className="w-16 h-16 md:w-20 md:h-20 rounded-xl shadow-lg glow-box object-cover"
            />

            <div>
              <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-emerald-400 via-green-400 to-cyan-400 bg-clip-text text-transparent font-[Space_Grotesk] tracking-wide">
                ✅ Phase 1 Roadmap — Troupe Inc. Cryptospace
              </h2>
              <p className="text-emerald-300/80 text-sm mt-1">
                Track our real-time progress as we build the most transparent
                crypto ecosystem
              </p>
            </div>
          </div>

          {/* Expand Button */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="bg-gradient-to-r from-emerald-500 to-green-500 text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition-all duration-300 text-sm shadow-lg whitespace-nowrap"
          >
            {isExpanded ? "📋 Minimize" : "📋 Expand Roadmap"}
          </button>
        </div>

        {/* Expanded Content */}
        {isExpanded && (
          <div className="mt-6 bg-gradient-to-r from-emerald-900/60 to-green-900/60 rounded-2xl border border-emerald-400/30 overflow-hidden">
            <div className="p-6">
              <div className="bg-black/40 rounded-2xl p-6 border border-emerald-400/20 text-center">
                <div className="text-emerald-400 font-semibold font-[Space_Grotesk] mb-6 text-lg">
                  Track Our Progress Through Phase 1 Development
                </div>

                <div className="text-emerald-300/90 text-lg leading-relaxed mb-6">
                  <p>
                    Follow along as we complete each milestone in our journey to
                    establish a fully transparent crypto ecosystem. Every task
                    checked off brings us closer to our goal of creating the
                    most transparent and interactive digital asset experience.
                  </p>
                </div>

                {/* View Full Roadmap Button */}
                <div className="flex justify-center">
                  <a
                    href="/roadmap"
                    className="bg-gradient-to-r from-emerald-500 to-green-500 text-white px-8 py-4 rounded-xl font-semibold hover:scale-105 transition-all duration-300 text-lg shadow-lg"
                  >
                    📋 View Full Roadmap
                  </a>
                </div>

                <div className="text-emerald-300/70 text-sm mt-4">
                  See our complete checklist with real-time progress updates
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
