"use client";

import { useState } from "react";

export function AddressValidationSection() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-gradient-to-r from-yellow-800/40 to-amber-800/40 rounded-2xl border border-yellow-400/30 p-6">
      <div className="flex items-center justify-between mb-6">
        <h4 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-yellow-400 via-amber-400 to-orange-400 bg-clip-text text-transparent font-[Space_Grotesk] tracking-wide">
          🔐 OFFICIAL ADDRESS VALIDATIONS
        </h4>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-xl font-semibold hover:scale-105 transition-all duration-300 flex items-center gap-2 text-sm"
        >
          {isExpanded ? (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
              Hide Details
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
              Show Details
            </>
          )}
        </button>
      </div>
      {isExpanded && (
        <div className="bg-gradient-to-r from-yellow-900/60 to-amber-900/60 rounded-2xl border border-yellow-400/30 overflow-hidden">
          <div className="p-8 text-center">
            <div className="text-8xl mb-6 animate-pulse">🔒</div>
            <h5 className="text-2xl font-bold text-white mb-4 font-[Space_Grotesk]">
              Secure Address Validation System
            </h5>
            <p className="text-yellow-100 text-lg leading-relaxed max-w-3xl mx-auto mb-8 font-[Space_Grotesk]">
              A revolutionary system to validate and authenticate wallet addresses within the TroupeCrypto ecosystem. Ensure secure transactions and prevent fraudulent activities with our advanced validation tokens.
            </p>
            <div className="bg-black/40 rounded-2xl p-6 border border-yellow-400/20 mb-8">
              <div className="flex items-center justify-center mb-3">
                <div className="w-3 h-3 bg-orange-400 rounded-full animate-pulse mr-3"></div>
                <span className="text-orange-400 font-semibold text-sm">DEVELOPMENT STATUS</span>
              </div>
              <p className="text-yellow-100 text-lg font-semibold font-[Space_Grotesk]">
                🚧 Currently Under Development 🚧
              </p>
              <p className="text-yellow-200/70 text-sm mt-2">
                Advanced security protocols and validation mechanisms in progress
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-black/30 rounded-xl p-4 border border-yellow-400/20">
                <div className="text-3xl mb-2">🛡️</div>
                <h6 className="text-yellow-300 font-semibold text-sm mb-1">Security</h6>
                <p className="text-yellow-200/70 text-xs">Multi-layer validation</p>
              </div>
              <div className="bg-black/30 rounded-xl p-4 border border-yellow-400/20">
                <div className="text-3xl mb-2">⚡</div>
                <h6 className="text-yellow-300 font-semibold text-sm mb-1">Speed</h6>
                <p className="text-yellow-200/70 text-xs">Instant verification</p>
              </div>
              <div className="bg-black/30 rounded-xl p-4 border border-yellow-400/20">
                <div className="text-3xl mb-2">🔗</div>
                <h6 className="text-yellow-300 font-semibold text-sm mb-1">Integration</h6>
                <p className="text-yellow-200/70 text-xs">Seamless ecosystem</p>
              </div>
            </div>
            <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-400/30 rounded-xl p-4">
              <p className="text-yellow-200 text-sm">
                <span className="font-semibold">Coming Soon:</span> Enhanced wallet security, fraud prevention, and trusted transaction verification
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
