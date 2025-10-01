import { useState } from "react";

export function NftSection() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleNotifySignup = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          source: "nft",
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setIsSuccess(true);
        setMessage(data.message || "Successfully signed up for NFT updates!");
        setEmail("");
      } else {
        setIsSuccess(false);
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch (error) {
      setIsSuccess(false);
      setMessage("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="flex flex-col items-center justify-center">
      <div className="bg-black/30 backdrop-blur-lg border border-purple-500/50 rounded-3xl p-8 max-w-4xl w-full glow-box">
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent mb-8 text-center font-[Space_Grotesk] tracking-wide">
          NFTs (COMING SOON)
        </h2>

        <div className="relative mb-6">
          <div className="bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-3xl p-8 min-h-[400px] flex flex-col items-center justify-center glow-box relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
              <span className="text-white font-semibold text-sm">
                COMING SOON
              </span>
            </div>
            <div className="text-8xl mb-6 animate-bounce">🍄</div>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-4 font-[Space_Grotesk]">
                Cosmic NFT Collection
              </h3>
              <p className="text-white/80 text-lg leading-relaxed max-w-md">
                Exclusive digital collectibles featuring cosmic themes, space
                adventures, and interstellar artwork.
              </p>
            </div>
          </div>
          <div className="mt-6 text-center">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-[Space_Grotesk]">
              All conceptualized and created by ZIG ZAG!
            </h3>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/60 to-pink-900/60 backdrop-blur-lg border border-purple-400/30 rounded-2xl p-6 text-center">
          <div className="flex items-center justify-center mb-3">
            <div className="w-3 h-3 bg-orange-400 rounded-full animate-pulse mr-3"></div>
            <span className="text-orange-400 font-semibold text-sm">
              STATUS UPDATE
            </span>
          </div>
          <p className="text-purple-100 text-lg font-semibold font-[Space_Grotesk]">
            🎁 Giveaways, Prizes, Passes, Airdrops, Staking, and More Coming
            Soon! 🚀
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <span className="bg-purple-500/30 text-purple-200 px-3 py-1 rounded-full text-sm">
              Giveaways
            </span>
            <span className="bg-pink-500/30 text-pink-200 px-3 py-1 rounded-full text-sm">
              Prizes
            </span>
            <span className="bg-orange-500/30 text-orange-200 px-3 py-1 rounded-full text-sm">
              Airdrops
            </span>
            <span className="bg-cyan-500/30 text-cyan-200 px-3 py-1 rounded-full text-sm">
              Staking
            </span>
            <span className="bg-green-500/30 text-green-200 px-3 py-1 rounded-full text-sm">
              Passes
            </span>
          </div>
        </div>

        <form onSubmit={handleNotifySignup} className="text-center mt-6">
          <div className="max-w-md mx-auto mb-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email for NFT updates"
              className="w-full px-4 py-3 bg-black/40 border border-purple-400/50 rounded-xl text-white placeholder-purple-200/70 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20"
              required
              disabled={isLoading}
            />
          </div>

          {message && (
            <div
              className={`mb-4 p-3 rounded-xl text-sm font-medium ${
                isSuccess
                  ? "bg-green-500/20 text-green-300 border border-green-500/30"
                  : "bg-red-500/20 text-red-300 border border-red-500/30"
              }`}
            >
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading || !email.trim()}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-4 px-8 rounded-2xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 glow-button text-lg disabled:opacity-50 disabled:transform-none disabled:hover:from-purple-500 disabled:hover:to-pink-500"
          >
            {isLoading ? (
              <>
                <div className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                Signing up...
              </>
            ) : (
              "🔔 Notify Me When Available"
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
