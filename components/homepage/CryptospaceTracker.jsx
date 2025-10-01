"use client";

import { useState, useEffect } from "react";

export function CryptospaceTracker() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [balances, setBalances] = useState({
    ethereum: { symbol: "ETH", address: "0xBAE...c113", balance: "—" },
    base: { symbol: "ETH", address: "0xBAE...c113", balance: "—" },
    solana: { symbol: "SOL", address: "ChKPDb...xJke", balance: "—" },
    bitcoin: { symbol: "BTC", address: "bc1qm...408", balance: "—" },
  });

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="bg-gradient-to-r from-purple-900/80 to-blue-900/80 backdrop-blur-lg border border-purple-500/50 rounded-3xl p-6 glow-box">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-green-400 rounded-sm"></div>
            <h2 className="text-xl md:text-2xl font-bold text-cyan-400 font-[Space_Grotesk]">
              LIVE MULTI-CHAIN BALANCE TRACKER
            </h2>
          </div>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="bg-cyan-500/20 text-cyan-400 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-cyan-500/30 transition-all duration-300 flex items-center gap-2"
          >
            {isExpanded ? "Hide" : "Show"} Tracker
            <svg
              className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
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
          </button>
        </div>

        {/* Expanded Content */}
        {isExpanded && (
          <div className="space-y-6">
            {/* Check Live Balances Button */}
            <div className="text-center">
              <button className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 py-3 rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300 w-full max-w-sm">
                Check Live Balances
              </button>
            </div>

            {/* Official Label */}
            <div className="text-center">
              <h3 className="text-white font-bold text-xl">
                Troupe Cryptospace Official
              </h3>
            </div>

            {/* Network Cards Grid */}
            <div className="grid grid-cols-2 gap-4">
              {/* Ethereum Card */}
              <div className="bg-purple-800/60 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 text-center">
                <h4 className="text-white font-bold text-lg mb-2">Ethereum</h4>
                <div className="w-8 h-1 bg-cyan-400 mx-auto mb-4"></div>
                <div className="text-cyan-400 font-bold text-sm mb-2">
                  {balances.ethereum.symbol}
                </div>
                <div className="text-gray-300 text-xs font-mono break-all">
                  {balances.ethereum.address}
                </div>
              </div>

              {/* Base Card */}
              <div className="bg-purple-800/60 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 text-center">
                <h4 className="text-white font-bold text-lg mb-2">Base</h4>
                <div className="w-8 h-1 bg-cyan-400 mx-auto mb-4"></div>
                <div className="text-cyan-400 font-bold text-sm mb-2">
                  {balances.base.symbol}
                </div>
                <div className="text-gray-300 text-xs font-mono break-all">
                  {balances.base.address}
                </div>
              </div>

              {/* Solana Card */}
              <div className="bg-purple-800/60 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 text-center">
                <h4 className="text-white font-bold text-lg mb-2">Solana</h4>
                <div className="w-8 h-1 bg-cyan-400 mx-auto mb-4"></div>
                <div className="text-cyan-400 font-bold text-sm mb-2">
                  {balances.solana.symbol}
                </div>
                <div className="text-gray-300 text-xs font-mono break-all">
                  {balances.solana.address}
                </div>
              </div>

              {/* Bitcoin Card */}
              <div className="bg-purple-800/60 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 text-center">
                <h4 className="text-white font-bold text-lg mb-2">Bitcoin</h4>
                <div className="w-8 h-1 bg-cyan-400 mx-auto mb-4"></div>
                <div className="text-cyan-400 font-bold text-sm mb-2">
                  {balances.bitcoin.symbol}
                </div>
                <div className="text-gray-300 text-xs font-mono break-all">
                  {balances.bitcoin.address}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
