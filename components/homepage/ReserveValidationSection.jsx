"use client";

import { useState } from "react";

export function ReserveValidationSection() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-gradient-to-r from-emerald-800/40 to-teal-800/40 rounded-2xl border border-emerald-400/30 p-6">
      <div className="flex items-center justify-between mb-6">
        <h4 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent font-[Space_Grotesk] tracking-wide">
          💎 RESERVE DEPOSIT VALIDATION TOKENS
        </h4>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2 rounded-xl font-semibold hover:scale-105 transition-all duration-300 flex items-center gap-2 text-sm"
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
        <div className="bg-gradient-to-r from-emerald-900/60 to-teal-900/60 rounded-2xl border border-emerald-400/30 overflow-hidden">
          <div className="p-8 text-center">
            <div className="mb-8">
              <img
                src="https://ucarecdn.com/76fdda6b-d71d-4d30-a428-bc19689386a4/-/format/auto/"
                alt="Daily Reserves Verification - Sept 31, 2025"
                className="w-full max-w-2xl mx-auto rounded-2xl border border-emerald-400/50 shadow-2xl"
              />
              <p className="text-emerald-300/80 text-sm mt-3 font-[Space_Grotesk]">
                Official Daily Reserves Verification Document
              </p>
            </div>
            <h5 className="text-2xl font-bold text-white mb-4 font-[Space_Grotesk]">
              Secure Reserve Validation System
            </h5>
            <p className="text-emerald-100 text-lg leading-relaxed max-w-3xl mx-auto mb-8 font-[Space_Grotesk]">
              Exclusive validation tokens for reserve deposits within the TroupeCrypto ecosystem. These tokens provide authentication and verification for large-scale reserve transactions and institutional deposits.
            </p>
            <div className="bg-black/40 rounded-2xl p-6 border border-emerald-400/20 mb-8">
              <div className="flex items-center justify-center mb-3">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse mr-3"></div>
                <span className="text-green-400 font-semibold text-sm">
                  LIVE ON ZORA
                </span>
              </div>
              <p className="text-emerald-100 text-lg font-semibold font-[Space_Grotesk] mb-4">
                🎨 Available Now on Zora Marketplace 🎨
              </p>
              <a
                href="https://zora.co/@troupereserves"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold py-4 px-8 rounded-2xl hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 transform hover:scale-105 glow-button text-lg"
              >
                🚀 View on Zora
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-black/30 rounded-xl p-4 border border-emerald-400/20">
                <div className="text-3xl mb-2">🔐</div>
                <h6 className="text-emerald-300 font-semibold text-sm mb-1">Validation</h6>
                <p className="text-emerald-200/70 text-xs">Secure deposit verification</p>
              </div>
              <div className="bg-black/30 rounded-xl p-4 border border-emerald-400/20">
                <div className="text-3xl mb-2">🏦</div>
                <h6 className="text-emerald-300 font-semibold text-sm mb-1">Reserves</h6>
                <p className="text-emerald-200/70 text-xs">Institutional backing</p>
              </div>
              <div className="bg-black/30 rounded-xl p-4 border border-emerald-400/20">
                <div className="text-3xl mb-2">✨</div>
                <h6 className="text-emerald-300 font-semibold text-sm mb-1">Exclusive</h6>
                <p className="text-emerald-200/70 text-xs">Limited collection</p>
              </div>
            </div>
            <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-400/30 rounded-xl p-6">
              <h6 className="text-emerald-200 font-semibold text-lg mb-2 font-[Space_Grotesk]">
                What are Reserve Validation Tokens?
              </h6>
              <p className="text-emerald-200/80 text-sm leading-relaxed">
                These exclusive NFT tokens serve as digital certificates for reserve deposits, providing authentication, verification, and proof of institutional backing within our ecosystem. Each token represents a commitment to the stability and growth of TroupeCrypto.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
