"use client";

import { useState, useEffect } from "react";

export function PortfolioSection() {
  const [isLoading, setIsLoading] = useState(false);
  const [balances, setBalances] = useState({});
  const [solanaDeltas, setSolanaDeltas] = useState({}); // Track SOL deltas

  // Static display values that can be updated daily
  const totalTroupeCrypto = 238892.847; // Troupe Cryptospace Official wallet balance
  const zigZagHoldings = 394491.579; // ZIG ZAG Personal Wallet + Artist Reserves
  const reserveHoldings = 480497.193; // Total Reserves
  const burnedTokens = 131798.8077; // Total Burned
  const totalMinted = 1335022.771; // Total Minted So Far
  const maxSupply = 1000000000;

  // Solscan Pro API Configuration
  const SOLSCAN_KEY =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjcmVhdGVkQXQiOjE3NTY2OTUzMDcxNDIsImVtYWlsIjoidHJvdXBlY3J5cHRvQGdtYWlsLmNvbSIsImFjdGlvbiI6InRva2VuLWFwaSIsImFwaVZlcnNpb24iOiJ2MiIsImlhdCI6MTc1NjY5NTMwN30.uUc7bICqOOw8WtEGCnKAvxfJad-68iBGw9ORBxn0zQY";
  const RPC_URL = "https://api.mainnet-beta.solana.com";
  const LAMPORTS = 1_000_000_000;

  // Config - Multi-chain API using separate keys
  const WALLETS = [
    {
      label: "Troupe Cryptospace Official",
      addresses: {
        eth: "0x6BAEB3b5c07AB9bDBFFebD6566B644B392aDc113",
        base: "0x6BAEB3b5c07AB9bDBFFebD6566B644B392aDc113",
        sol: "ChkPD6neYZ2pTBR1CL3bicfJMD3fHANioqsZQrCUxJke",
        btc: "bc1qmnfj7sed5320ha807f8027gq4kk2luv5xt4aq0",
      },
    },
  ];

  const CHAINS = [
    {
      key: "eth",
      name: "Ethereum",
      baseUrl: "https://api.etherscan.io/v2/api?chainid=1",
      unit: "ETH",
      apiKey: "9J6Y3PKD96IUI321JHIPM46NAEJK1KKQ62",
    },
    {
      key: "base",
      name: "Base",
      baseUrl: "https://api.etherscan.io/v2/api?chainid=8453",
      unit: "ETH",
      apiKey: "9J6Y3PKD96IUI321JHIPM46NAEJK1KKQ62",
    },
    {
      key: "sol",
      name: "Solana",
      baseUrl: "https://public-api.solscan.io",
      unit: "SOL",
      apiKey: null, // Not using API for SOL
    },
    {
      key: "btc",
      name: "Bitcoin",
      baseUrl: null,
      unit: "BTC",
      apiKey: null,
      staticBalance: 0, // Static balance
    },
  ];

  // Utils
  const toEth = (wei) => Number(wei) / 1e18;
  const fmt = (n) =>
    Number(n).toLocaleString(undefined, { maximumFractionDigits: 6 });
  const fmtSol = (n) =>
    Number(n).toLocaleString(undefined, { maximumFractionDigits: 6 });
  const pause = (ms) => new Promise((r) => setTimeout(r, ms));
  const nowSec = () => Math.floor(Date.now() / 1000);
  const lamportsToSOL = (lam) => Number(lam) / LAMPORTS;

  // Calculate percentage helper
  const calculatePercentage = (amount) => {
    return ((amount / maxSupply) * 100).toFixed(6);
  };

  // Fetch balance using backend API
  async function fetchBalance(chain, address) {
    try {
      const res = await fetch(
        `/api/balances?chain=${chain}&address=${address}`,
      );
      if (!res.ok) {
        const errorData = await res.json();
        return { ok: false, text: errorData.error || `HTTP ${res.status}` };
      }

      const data = await res.json();
      return data;
    } catch (error) {
      console.error(`Balance fetch error for ${chain}:`, error);
      return { ok: false, text: "Network Error" };
    }
  }

  // Run balances check for all chains
  async function checkBalances() {
    setIsLoading(true);
    const newBalances = {};
    const newDeltas = {};

    for (let w = 0; w < WALLETS.length; w++) {
      const wallet = WALLETS[w];
      newBalances[wallet.label] = {};
      newDeltas[wallet.label] = {};

      for (let c = 0; c < CHAINS.length; c++) {
        const chain = CHAINS[c];
        const address = wallet.addresses[chain.key];

        if (!address) {
          newBalances[wallet.label][chain.key] = "No Address";
          continue;
        }

        // Handle Bitcoin static balance
        if (chain.key === "btc" && chain.staticBalance !== undefined) {
          newBalances[wallet.label][chain.key] = fmt(chain.staticBalance);
          // Update state incrementally for live updates
          setBalances({ ...newBalances });
          continue;
        }

        const res = await fetchBalance(chain.key, address);

        newBalances[wallet.label][chain.key] = res.ok
          ? chain.key === "sol"
            ? fmtSol(res.value)
            : fmt(res.value)
          : res.text || res.error || "API Error";

        console.log(`Balance result for ${wallet.label} ${chain.name}:`, res);

        await pause(250); // Rate limiting

        // Update state incrementally for live updates
        setBalances({ ...newBalances });
        setSolanaDeltas({ ...newDeltas });
      }
    }

    setIsLoading(false);
  }

  // Auto-fetch balances on component mount
  useEffect(() => {
    checkBalances();
  }, []);

  const formatAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatDelta = (delta) => {
    if (delta === undefined || delta === 0) return "";
    const sign = delta > 0 ? "+" : "";
    return `(${sign}${fmtSol(delta)} 24h)`;
  };

  return (
    <section className="flex flex-col items-center justify-center">
      {/* TroupeCrypto Coin Info Section */}
      <div className="bg-black/30 backdrop-blur-lg border border-purple-500/50 rounded-3xl p-8 max-w-6xl w-full glow-box mb-12">
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent text-center font-[Space_Grotesk] tracking-wide mb-8">
          🚀 TROUPECRYPTO TOKEN
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Token Info */}
          <div className="bg-gradient-to-r from-purple-900/60 to-pink-900/60 rounded-2xl border border-purple-400/30 p-6">
            <div className="text-center space-y-4">
              <div className="text-purple-400 font-semibold font-[Space_Grotesk] text-xl">
                Current Price
              </div>
              <div className="text-5xl font-mono text-purple-300 font-bold">
                $0.000247
              </div>
              <div className="text-green-400 text-lg font-semibold">
                +12.4% (24h)
              </div>
              <div className="text-purple-300/70 text-sm">
                Market Cap: $329,458
              </div>
            </div>
          </div>

          {/* Price Chart Placeholder */}
          <div className="bg-gradient-to-r from-indigo-900/60 to-purple-900/60 rounded-2xl border border-indigo-400/30 p-6">
            <div className="text-center">
              <div className="text-indigo-400 font-semibold font-[Space_Grotesk] text-xl mb-4">
                7-Day Chart
              </div>
              <div className="h-32 bg-black/40 rounded-xl border border-indigo-400/20 flex items-center justify-center">
                <div className="text-indigo-300/70">Chart Coming Soon</div>
              </div>
            </div>
          </div>
        </div>

        {/* Buy Button */}
        <div className="text-center mt-8">
          <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-8 rounded-2xl text-xl transition-all duration-300 transform hover:scale-105 glow-box">
            🛒 Buy TroupeCrypto
          </button>
          <div className="text-purple-300/70 text-sm mt-2">
            Available on DEX platforms
          </div>
        </div>
      </div>

      {/* Total Coins Minted Section */}
      <div className="bg-black/30 backdrop-blur-lg border border-blue-500/50 rounded-3xl p-8 max-w-6xl w-full glow-box">
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent text-center font-[Space_Grotesk] tracking-wide">
          🪙 TOTAL COINS MINTED
        </h2>

        <div className="bg-gradient-to-r from-blue-900/60 to-indigo-900/60 rounded-2xl border border-blue-400/30 overflow-hidden">
          <div className="p-6">
            <div className="bg-black/40 rounded-2xl p-6 border border-blue-400/20 text-center">
              <div className="text-blue-400 font-semibold font-[Space_Grotesk] text-lg">
                Total Minted / Max Supply
              </div>
              <div className="text-4xl font-mono text-blue-300 font-bold">
                {fmt(totalMinted)} / {fmt(maxSupply)}
              </div>
              <div className="text-blue-400 text-sm">TROUPECRYPTO</div>
              <div className="text-blue-300/70 text-xs">Updated Daily</div>
            </div>
          </div>
        </div>
      </div>

      {/* Combined Holdings Section */}
      <div className="bg-black/30 backdrop-blur-lg border border-green-500/50 rounded-3xl p-8 max-w-6xl w-full glow-box">
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-400 via-emerald-400 to-cyan-400 bg-clip-text text-transparent text-center font-[Space_Grotesk] tracking-wide">
          💎 TROUPECRYPTO HOLDINGS
        </h2>

        <div className="bg-gradient-to-r from-green-900/60 to-emerald-900/60 rounded-2xl border border-green-400/30 overflow-hidden">
          <div className="p-6 space-y-6">
            {/* TroupeCrypto Official Holdings */}
            <div className="bg-black/40 rounded-2xl p-6 border border-green-400/20 text-center">
              <div className="text-green-400 font-semibold font-[Space_Grotesk] text-lg">
                Troupe Cryptospace Official
              </div>
              <div className="text-4xl font-mono text-green-300 font-bold">
                {fmt(totalTroupeCrypto)}
              </div>
              <div className="text-green-400 text-sm">TROUPECRYPTO</div>
              <div className="text-green-300/80 text-lg font-semibold">
                {calculatePercentage(totalTroupeCrypto)}%
              </div>
              <div className="text-green-300/70 text-xs">Updated Daily</div>
            </div>

            {/* ZIG ZAG Holdings */}
            <div className="bg-black/40 rounded-2xl p-6 border border-orange-400/20 text-center">
              <div className="text-orange-400 font-semibold font-[Space_Grotesk] text-lg">
                ZIG ZAG Holdings
              </div>
              <div className="text-4xl font-mono text-orange-300 font-bold">
                {fmt(zigZagHoldings)}
              </div>
              <div className="text-orange-400 text-sm">TROUPECRYPTO</div>
              <div className="text-orange-300/80 text-lg font-semibold">
                {calculatePercentage(zigZagHoldings)}%
              </div>
              <div className="text-orange-300/70 text-xs">Updated Daily</div>
            </div>

            {/* Reserve Holdings */}
            <div className="bg-black/40 rounded-2xl p-6 border border-violet-400/20 text-center">
              <div className="text-violet-400 font-semibold font-[Space_Grotesk] text-lg">
                Reserve Holdings
              </div>
              <div className="text-4xl font-mono text-violet-300 font-bold">
                {fmt(reserveHoldings)}
              </div>
              <div className="text-violet-400 text-sm">TROUPECRYPTO</div>
              <div className="text-violet-300/80 text-lg font-semibold">
                {calculatePercentage(reserveHoldings)}%
              </div>
              <div className="text-violet-300/70 text-xs">Updated Daily</div>
            </div>
          </div>
        </div>
      </div>

      {/* Burn Section */}
      <div className="bg-black/30 backdrop-blur-lg border border-red-500/50 rounded-3xl p-8 max-w-6xl w-full glow-box mb-20">
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent text-center font-[Space_Grotesk] tracking-wide">
          🔥 BURN TRACKER
        </h2>

        <div className="bg-gradient-to-r from-red-900/60 to-orange-900/60 rounded-2xl border border-red-400/30 overflow-hidden">
          <div className="p-6">
            <div className="bg-black/40 rounded-2xl p-6 border border-red-400/20 text-center">
              <div className="text-red-400 font-semibold font-[Space_Grotesk] text-lg">
                Total Burned TroupeCrypto
              </div>
              <div className="text-4xl font-mono text-red-300 font-bold">
                {fmt(burnedTokens)}
              </div>
              <div className="text-red-400 text-sm">TROUPECRYPTO</div>
              <div className="text-red-300/80 text-lg font-semibold">
                {calculatePercentage(burnedTokens)}%
              </div>
              <div className="text-red-300/70 text-xs">Permanently Removed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
