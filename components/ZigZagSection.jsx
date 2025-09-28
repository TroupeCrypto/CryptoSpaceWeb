"use client";

import { useState } from "react";

export function ZigZagSection() {
  const [isExpanded, setIsExpanded] = useState(false);
  const zigZagHoldings = 394491.579;
  const maxSupply = 1000000000;

  // Calculate percentage helper
  const calculatePercentage = (amount) => {
    return ((amount / maxSupply) * 100).toFixed(6);
  };

  // Format number helper
  const fmt = (n) =>
    Number(n).toLocaleString(undefined, { maximumFractionDigits: 6 });

  return (
    <section className="flex flex-col items-center justify-center">
      {/* ZIG ZAG Founder Section */}
      <div className="bg-black/30 backdrop-blur-lg border border-cyan-500/50 rounded-3xl p-8 max-w-6xl w-full glow-box">
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent mb-8 text-center font-[Space_Grotesk] tracking-wide">
          👨‍💼 ZIG ZAG
          <br />
          <span className="text-2xl md:text-3xl">
            Founder/Owner/Asset Manager
          </span>
        </h2>

        <div className="bg-gradient-to-r from-cyan-900/60 to-blue-900/60 rounded-2xl border border-cyan-400/30 overflow-hidden">
          <div className="p-6">
            <div className="bg-black/40 rounded-2xl p-6 border border-cyan-400/20">
              {/* Profile Image */}
              <div className="flex justify-center mb-6">
                <img
                  src="https://ucarecdn.com/98d4ab92-3b26-4ccc-9ce2-f1eaed81aff2/-/format/auto/"
                  alt="ZIG ZAG Founder Portrait"
                  className="w-64 h-64 rounded-2xl border-4 border-cyan-400/50 shadow-2xl"
                />
              </div>

              <div className="text-cyan-400 font-semibold font-[Space_Grotesk] mb-6 text-2xl text-center">
                **Meet ZIG ZAG**
              </div>

              {/* Bio Toggle Button */}
              <div className="text-center mb-4">
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-2 rounded-xl font-semibold hover:scale-105 transition-all duration-300"
                >
                  {isExpanded ? "Hide Bio" : "Read Full Bio"}
                </button>
              </div>

              {/* Collapsible Bio Content */}
              {isExpanded && (
                <div className="text-cyan-300/90 text-lg leading-relaxed space-y-4 mb-6">
                  <p>
                    ZIG ZAG is the founder of Troupe Includes, LTD. Born and
                    raised in Wildwood, New Jersey, and now splitting time
                    between Las Vegas and South Jersey, ZIG ZAG has built more
                    than a stage name — it's the nucleus of a movement.
                  </p>

                  <p>
                    Music is the heartbeat. Every project — from the full-length
                    Myth:Created to singles like ISO and Red Pills / Blue Pills
                    — is written, recorded, and produced entirely in-house. ZIG
                    ZAG's sound is experimental yet grounded, carrying the
                    weight of lived experience and the freedom of true
                    independence.
                  </p>

                  <p>
                    But the work doesn't stop at music. Through Troupe Inc., ZIG
                    ZAG has spun off worlds in collectibles, crypto, and art,
                    all designed to feed into one another. Trading cards, NFTs,
                    daily updates, and validation tokens aren't side projects —
                    they're part of a larger story where creativity and
                    transparency collide.
                  </p>

                  <p>
                    ZIG ZAG is an open experiment: a fusion of music, art, and
                    technology, where fans don't just watch — they participate.
                  </p>
                </div>
              )}

              {/* Holdings and Portfolio Info */}
              <div className="mt-6 grid md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-r from-cyan-800/40 to-blue-800/40 rounded-xl p-4 border border-cyan-400/20">
                  <div className="text-cyan-300 font-semibold mb-2">
                    TroupeCrypto Holdings
                  </div>
                  <div className="text-cyan-300/80 text-sm">
                    <strong>Current Holdings:</strong> {fmt(zigZagHoldings)}{" "}
                    TROUPECRYPTO
                    <br />
                    <strong>Ownership Percentage:</strong>{" "}
                    {calculatePercentage(zigZagHoldings)}%
                  </div>
                </div>

                <div className="bg-gradient-to-r from-cyan-800/40 to-blue-800/40 rounded-xl p-4 border border-cyan-400/20">
                  <div className="text-cyan-300 font-semibold mb-2">
                    Creative Portfolio
                  </div>
                  <div className="text-cyan-300/80 text-sm">
                    Music • Art • Collectibles • NFTs • Crypto • Technology
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
