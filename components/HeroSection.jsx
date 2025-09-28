import { useState } from "react";
import { SignupForm } from "./SignupForm";

export function HeroSection({ contractAddress }) {
  return (
    <section className="flex flex-col items-center justify-center text-center">
      <div className="bg-purple-900/80 backdrop-blur-lg border border-purple-500/50 rounded-3xl p-8 glow-box">
        <img
          src="https://ucarecdn.com/a441a3a3-2879-4580-91a1-717f626615f7/-/format/auto/"
          alt="Welcome To Troupe CryptoSpace"
          className="w-full max-w-4xl mx-auto rounded-2xl"
        />
      </div>

      <div className="mb-20 mt-20">
        <img
          src="https://ucarecdn.com/da50b363-13f3-43a1-a022-dc32f988ae41/-/format/auto/"
          alt="Cryptospace Logo"
          className="w-64 md:w-96 mx-auto rounded-full glow-box"
        />
      </div>

      <SignupForm />
    </section>
  );
}
