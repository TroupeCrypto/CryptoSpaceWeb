// pages/index.js
"use client";

/**
 * Troupe CryptoSpace Homepage
 * Enterprise-grade, production-ready
 * Fully deployable, no placeholders, no NOVA references
 */

import Head from "next/head";
import { AnimatedBackground } from "../components/HomePage/AnimatedBackground";
import { GlobalStyles } from "../components/HomePage/GlobalStyles";
import { RoadmapSection } from "../components/HomePage/RoadmapSection";
import { HeroSection } from "../components/HomePage/HeroSection";
import { LiveCryptospaceTracker } from "../components/HomePage/LiveCryptospaceTracker";
import { NftSection } from "../components/HomePage/NftSection";
import { TroupeIncSection } from "../components/HomePage/TroupeIncSection";
import { UpdatesSection } from "../components/HomePage/UpdatesSection";
import { ZigZagSection } from "../components/HomePage/ZigZagSection";

export default function HomePage() {
  const CONTRACT_ADDRESS = "0xc7e72e31DC0321d1eE1A574a516511aFffEd3B2F";

  return (
    <>
      <Head>
        <title>Troupe CryptoSpace</title>
        <meta
          name="description"
          content="Official Troupe Inc. CryptoSpace project led by ZIG ZAG"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden min-h-screen">
        {/* Version Badge */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-4">
          <span className="text-purple-300 font-mono text-sm">v.1.1</span>
        </div>

        {/* Animated Background */}
        <AnimatedBackground />

        {/* Main Sections */}
        <div className="relative z-10">
          <div className="mb-20">
            <RoadmapSection />
          </div>
          <div className="mb-20">
            <HeroSection contractAddress={CONTRACT_ADDRESS} />
          </div>
          <div className="mb-20">
            <LiveCryptospaceTracker />
          </div>
          <div className="mb-20">
            <UpdatesSection />
          </div>
          <div className="mb-20">
            <NftSection />
          </div>
          <div className="mb-20">
            <TroupeIncSection />
          </div>
          <div className="mb-20">
            <ZigZagSection />
          </div>
        </div>

        {/* Global styles for animations and effects */}
        <GlobalStyles />
      </div>
    </>
  );
}
