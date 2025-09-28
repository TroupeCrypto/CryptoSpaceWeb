"use client";

import { useState } from "react";

// Balance tracker configuration
export const WALLETS = [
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

export const CHAINS = [
  {
    key: "eth",
    name: "Ethereum",
    unit: "ETH",
  },
  {
    key: "base",
    name: "Base",
    unit: "ETH",
  },
  {
    key: "sol",
    name: "Solana",
    unit: "SOL",
  },
  {
    key: "btc",
    name: "Bitcoin",
    unit: "BTC",
    staticBalance: 0,
  },
];

// Utils for balance tracker
const fmt = (n) =>
  Number(n).toLocaleString(undefined, { maximumFractionDigits: 6 });
const fmtSol = (n) =>
  Number(n).toLocaleString(undefined, { maximumFractionDigits: 6 });
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

export function useBalanceTracker() {
  const [isLoading, setIsLoading] = useState(false);
  const [balances, setBalances] = useState({});
  const [solanaDeltas, setSolanaDeltas] = useState({});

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
          setBalances({ ...newBalances });
          continue;
        }

        const res = await fetchBalance(chain.key, address);

        newBalances[wallet.label][chain.key] = res.ok
          ? chain.key === "sol"
            ? fmtSol(res.value)
            : fmt(res.value)
          : res.text || res.error || "API Error";

        await pause(250);
        setBalances({ ...newBalances });
        setSolanaDeltas({ ...newDeltas });
      }
    }

    setIsLoading(false);
  }

  return {
    isLoading,
    balances,
    solanaDeltas,
    checkBalances,
  };
}
