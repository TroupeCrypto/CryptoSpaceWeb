"use client";

import {
  useBalanceTracker,
  WALLETS,
  CHAINS,
} from "../../hooks/useBalanceTracker.js";

const fmtSol = (n) =>
  Number(n).toLocaleString(undefined, { maximumFractionDigits: 6 });

const formatAddress = (address) => {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

const formatDelta = (delta) => {
  if (delta === undefined || delta === 0) return "";
  const sign = delta > 0 ? "+" : "";
  return `(${sign}${fmtSol(delta)} 24h)`;
};

export function DeleteMe({ isExpanded, onToggle }) {
  const { isLoading, balances, solanaDeltas, checkBalances } =
    useBalanceTracker();

  return (
    <div className="mt-8 border-t border-emerald-400/30 pt-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent font-[Space_Grotesk] tracking-wide">
          📊 LIVE MULTI-CHAIN BALANCE TRACKER
        </h3>
        <button
          onClick={onToggle}
          className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 rounded-xl font-semibold hover:scale-105 transition-all duration-300 flex items-center gap-2 text-sm"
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
              Hide Tracker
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
              Show Tracker
            </>
          )}
        </button>
      </div>

      {isExpanded && (
        <div className="space-y-6">
          {/* Balance Tracker Section */}
          <div className="bg-gradient-to-r from-purple-900/60 to-blue-900/60 rounded-2xl border border-purple-400/30 overflow-hidden">
            <div className="text-center p-6 bg-black/40 border-b border-purple-400/30">
              <button
                onClick={checkBalances}
                disabled={isLoading}
                className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100"
              >
                {isLoading ? "Checking Balances..." : "Check Live Balances"}
              </button>
            </div>

            <div className="p-6">
              <div className="space-y-6">
                {WALLETS.map((wallet) => (
                  <div
                    key={wallet.label}
                    className="bg-gradient-to-r from-purple-800/60 to-blue-800/60 rounded-xl border border-purple-400/20 overflow-hidden"
                  >
                    <div className="bg-black/40 p-4 border-b border-purple-400/30">
                      <h4 className="text-xl font-bold text-white font-[Space_Grotesk]">
                        {wallet.label}
                      </h4>
                    </div>
                    <div className="p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {CHAINS.map((chain) => {
                          const address = wallet.addresses[chain.key];
                          const delta = solanaDeltas[wallet.label]?.[chain.key];
                          return (
                            <div
                              key={chain.key}
                              className="bg-black/30 rounded-xl p-4 border border-purple-400/20"
                            >
                              <div className="text-white font-semibold font-[Space_Grotesk]">
                                {chain.name}
                              </div>
                              <div className="text-2xl font-mono text-emerald-400 font-bold">
                                {balances[wallet.label]?.[chain.key] || "—"}
                              </div>
                              <div className="text-purple-300 text-sm">
                                {chain.unit}
                                {chain.key === "sol" && delta !== undefined && (
                                  <div
                                    className={`text-xs ${delta >= 0 ? "text-green-400" : "text-red-400"}`}
                                  >
                                    {formatDelta(delta)}
                                  </div>
                                )}
                              </div>
                              {address && (
                                <div className="text-purple-300/70 font-mono text-xs">
                                  {formatAddress(address)}
                                </div>
                              )}
                              {!address && (
                                <div className="text-purple-300/50 text-xs">
                                  No Address
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
