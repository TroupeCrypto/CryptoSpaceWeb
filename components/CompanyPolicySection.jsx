"use client";

import { useState } from "react";

export function CompanyPolicySection() {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleViewOnZora = () => {
    window.open("https://zora.co/troupecrypto", "_blank");
  };

  return (
    <div className="bg-black/30 rounded-2xl border border-emerald-500/30 p-6">
      <div className="flex items-center justify-between mb-6">
        <h4 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent font-[Space_Grotesk] tracking-wide">
          📄 COMPANY POLICY STATEMENTS
        </h4>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2 rounded-xl font-semibold hover:scale-105 transition-all duration-300 flex items-center gap-2 text-sm"
        >
          {isExpanded ? (
            <>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 15l7-7 7 7"
                />
              </svg>
              Hide Details
            </>
          ) : (
            <>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
              Expand
            </>
          )}
        </button>
      </div>

      {isExpanded && (
        <div className="bg-black/40 rounded-2xl border border-emerald-500/30 overflow-hidden">
          <div className="p-8 text-center">
            <div className="mb-8">
              <img
                src="https://ucarecdn.com/da50b363-13f3-43a1-a022-dc32f988ae41/-/format/auto/"
                alt="Cryptospace Policy"
                className="w-24 h-24 rounded-full shadow-2xl mx-auto"
              />
            </div>
            <h5 className="text-2xl font-bold text-white mb-4 font-[Space_Grotesk]">
              Official Policy Documents
            </h5>
            <p className="text-emerald-100 text-lg leading-relaxed max-w-3xl mx-auto mb-8 font-[Space_Grotesk]">
              Access our comprehensive policy statements, terms of service, and
              official documentation through our Zora marketplace. All company
              policies are transparently published and regularly updated.
            </p>

            <div className="bg-black/40 rounded-2xl p-6 border border-emerald-400/20 mb-8">
              <div className="flex items-center justify-center mb-3">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse mr-3"></div>
                <span className="text-green-400 font-semibold text-sm">
                  LIVE ON ZORA
                </span>
              </div>
              <p className="text-emerald-100 text-lg font-semibold font-[Space_Grotesk] mb-4">
                📄 Policy Documents Available Now 📄
              </p>
              <button
                onClick={handleViewOnZora}
                className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold py-4 px-8 rounded-2xl hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 transform hover:scale-105 glow-button text-lg"
              >
                📄 View on Zora
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-black/30 rounded-xl p-4 border border-emerald-400/20">
                <div className="text-3xl mb-2">📋</div>
                <h6 className="text-emerald-300 font-semibold text-sm mb-1">
                  Terms
                </h6>
                <p className="text-emerald-200/70 text-xs">Terms of service</p>
              </div>
              <div className="bg-black/30 rounded-xl p-4 border border-emerald-400/20">
                <div className="text-3xl mb-2">🔒</div>
                <h6 className="text-emerald-300 font-semibold text-sm mb-1">
                  Privacy
                </h6>
                <p className="text-emerald-200/70 text-xs">Privacy policy</p>
              </div>
              <div className="bg-black/30 rounded-xl p-4 border border-emerald-400/20">
                <div className="text-3xl mb-2">⚖️</div>
                <h6 className="text-emerald-300 font-semibold text-sm mb-1">
                  Legal
                </h6>
                <p className="text-emerald-200/70 text-xs">Legal framework</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-400/30 rounded-xl p-6">
              <h6 className="text-emerald-200 font-semibold text-lg mb-2 font-[Space_Grotesk]">
                Transparency First
              </h6>
              <p className="text-emerald-200/80 text-sm leading-relaxed">
                All company policies are publicly available and designed with
                transparency as the core principle. We believe in open
                communication about how we operate, handle data, and structure
                our business practices.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
