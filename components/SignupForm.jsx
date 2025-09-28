"use client";
import { useSignupForm } from "../../hooks/useSignupForm";

export function SignupForm() {
  const { email, setEmail, isLoading, message, handleSignup } = useSignupForm();

  return (
    <form
      onSubmit={handleSignup}
      className="bg-black/30 backdrop-blur-lg border border-purple-500/50 rounded-2xl p-8 max-w-md w-full glow-box"
    >
      <div className="mb-6">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          required
          className="w-full px-4 py-3 bg-purple-900/50 border border-cyan-400/50 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/50 glow-input"
        />
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-green-400 to-blue-500 text-black font-bold py-3 px-6 rounded-xl hover:from-green-500 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 glow-button disabled:opacity-50"
      >
        {isLoading ? "Signing up..." : "🚀 SIGNUP FOR UPDATES"}
      </button>
      {message && (
        <div
          className={`mt-4 p-3 rounded-xl text-center ${message.includes("Error") ? "bg-red-500/20 text-red-300" : "bg-green-500/20 text-green-300"}`}
        >
          {message}
        </div>
      )}
    </form>
  );
}
