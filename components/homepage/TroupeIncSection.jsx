"use client";

import { useState } from "react";
import { CompanyInfoSection } from "./CompanyInfoSection.jsx";
import { DeleteMe } from "./LiveTracker.jsx";
import { ValidationsSection } from "./ValidationsSection.jsx";
import { CompanyPolicySection } from "./CompanyPolicySection.jsx";

export function TroupeIncSection() {
  const [isBioExpanded, setIsBioExpanded] = useState(false);
  const [isBalanceTrackerExpanded, setIsBalanceTrackerExpanded] =
    useState(false);

  const handleToggleBio = () => {
    const newExpandedState = !isBioExpanded;
    setIsBioExpanded(newExpandedState);
    // When "Read company bio" is toggled, it overrides the balance tracker state
    setIsBalanceTrackerExpanded(newExpandedState);
  };

  return (
    <section className="flex flex-col items-center justify-center">
      <div className="bg-black/30 backdrop-blur-lg border border-emerald-500/50 rounded-3xl p-8 max-w-6xl w-full glow-box">
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent mb-8 text-center font-[Space_Grotesk] tracking-wide">
          🏢 TROUPE INC.
        </h2>

        <CompanyInfoSection
          isExpanded={isBioExpanded}
          onToggle={handleToggleBio}
        />

        <DeleteMe
          isExpanded={isBalanceTrackerExpanded}
          onToggle={() =>
            setIsBalanceTrackerExpanded(!isBalanceTrackerExpanded)
          }
        />

        <ValidationsSection />

        <div className="mt-8 border-t border-orange-400/30 pt-8">
          <CompanyPolicySection />
        </div>
      </div>
    </section>
  );
}
