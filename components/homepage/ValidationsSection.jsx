"use client";

import { useState } from "react";
import { ReserveValidationSection } from "./ReserveValidationSection.jsx";
import { AddressValidationSection } from "./AddressValidationSection.jsx";

export function ValidationsSection() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="mt-8 border-t border-purple-400/30 pt-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-violet-400 bg-clip-text text-transparent font-[Space_Grotesk] tracking-wide">
          🔐 VALIDATIONS
        </h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="bg-gradient-to-r from-purple-500 to-violet-500 text-white px-4 py-2 rounded-xl font-semibold hover:scale-105 transition-all duration-300 flex items-center gap-2 text-sm"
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
              Show Details
            </>
          )}
        </button>
      </div>

      {isExpanded && (
        <div className="space-y-6">
          <ReserveValidationSection />
          <AddressValidationSection />
        </div>
      )}
    </div>
  );
}
