"use client";

import { useEffect, useState } from "react";

export default function CoinTicker() {
  const [visible, setVisible] = useState(true);
  const [price, setPrice] = useState(0.0142); // Default TRC price (example)

  // Load state from localStorage
  useEffect(() => {
    const savedState = localStorage.getItem("coinTickerVisible");
    if (savedState !== null) {
      setVisible(savedState === "true");
    }
  }, []);

  // Save state to localStorage
  useEffect(() => {
    localStorage.setItem("coinTickerVisible", visible.toString());
  }, [visible]);

  // Example: update TRC price dynamically (hook up API later if desired)
  useEffect(() => {
    const interval = setInterval(() => {
      // Replace with fetch(`/api/trc-price`) later
      setPrice((p) => p + (Math.random() - 0.5) * 0.0001); // Fake live variation
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 w-full bg-gray-900 text-white z-50 shadow-md">
      <div className="flex items-center justify-between px-4 py-2">
        {/* Scrolling ticker */}
        <div className="overflow-hidden whitespace-nowrap flex-1">
          <div className="animate-marquee inline-block">
            <span className="mx-6 font-bold">
              TRC (TroupeCrypto): ${price.toFixed(4)}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="ml-4 flex space-x-2">
          <button
            onClick={() => setVisible(false)}
            className="px-2 py-1 text-sm bg-red-600 hover:bg-red-700 rounded"
          >
            ✕ Close
          </button>
        </div>
      </div>

      <style jsx>{`
        .animate-marquee {
          display: inline-block;
          white-space: nowrap;
          animation: marquee 15s linear infinite;
        }
        @keyframes marquee {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
      `}</style>
    </div>
  );
}
