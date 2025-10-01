"use client";
import { useState, useEffect } from "react";

export function UpdatesSection() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [articles, setArticles] = useState([]);
  const [loadingArticles, setLoadingArticles] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch approved reporter articles
  useEffect(() => {
    fetchReporterArticles();
  }, []);

  const fetchReporterArticles = async () => {
    try {
      setLoadingArticles(true);
      const response = await fetch("/api/news-updates?limit=10");
      if (!response.ok) throw new Error("Failed to fetch articles");

      const data = await response.json();
      setArticles(data.articles || []);
    } catch (error) {
      console.error("Error fetching reporter articles:", error);
      // Fallback to sample data for demonstration
      setArticles(getSampleArticles());
    } finally {
      setLoadingArticles(false);
    }
  };

  const getSampleArticles = () => {
    return [
      {
        id: 1,
        title: "🪙 TroupeCrypto Full Integration Live!",
        excerpt:
          "TroupeCrypto Business Plan Test Coin now has complete integration on our site! Experience real-time trading, buying, selling, and comprehensive coin stats tracking all in one place.",
        content:
          "TroupeCrypto Business Plan Test Coin now has complete integration on our site! Experience real-time trading, buying, selling, and comprehensive coin stats tracking all in one place. Monitor live price charts, view transaction data, and access detailed analytics for the ultimate crypto experience.\n\nThis integration represents a major milestone in our development roadmap, bringing together cutting-edge blockchain technology with user-friendly interfaces. Users can now seamlessly interact with TroupeCrypto directly from our platform, making it easier than ever to participate in the crypto economy.\n\nKey features include:\n- Real-time price tracking and charts\n- Instant buy/sell functionality\n- Comprehensive transaction history\n- Advanced analytics and insights\n- Secure wallet integration\n\nWe're excited to see how our community embraces these new capabilities and look forward to continued innovation in the cryptospace.",
        published_date: "2025-09-06T00:00:00Z",
        category_name: "CRYPTO",
        category_color: "text-green-400",
      },
      {
        id: 2,
        title: "🎵 ZIG ZAG Music Now Streaming Free!",
        excerpt:
          "Discover ZIG ZAG's incredible music collection now available for free streaming on our site playlist! Immerse yourself in cosmic beats and stellar soundscapes while exploring the cryptospace.",
        content:
          "Discover ZIG ZAG's incredible music collection now available for free streaming on our site playlist! Immerse yourself in cosmic beats and stellar soundscapes while exploring the cryptospace. Turn on your audio and let the music enhance your trading experience.\n\nOur music integration features:\n- High-quality audio streaming\n- Persistent playback across pages\n- Custom playlists curated by ZIG ZAG\n- Volume controls and preferences\n- Mobile-optimized player interface\n\nThe music continues playing seamlessly as you navigate through different sections of our platform, creating an immersive experience that enhances your journey through the cryptospace.",
        published_date: "2025-09-05T00:00:00Z",
        category_name: "MUSIC",
        category_color: "text-blue-400",
      },
    ];
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    try {
      const response = await fetch("/api/admin/signups", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          source: "updates",
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("🎉 Successfully subscribed to updates!");
        setEmail("");
      } else {
        setMessage(data.error || "Something went wrong");
      }
    } catch (error) {
      console.error("Signup error:", error);
      setMessage("Error signing up. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReadArticle = (article) => {
    setSelectedArticle(article);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedArticle(null);
  };

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && isModalOpen) {
        closeModal();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isModalOpen]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getStatusColor = (categoryName) => {
    switch (categoryName?.toUpperCase()) {
      case "CRYPTO":
      case "LIVE":
        return "text-green-400";
      case "MUSIC":
        return "text-blue-400";
      case "WEB3":
        return "text-cyan-400";
      case "MARKETPLACE":
        return "text-orange-400";
      case "PLATFORM":
        return "text-purple-400";
      default:
        return "text-green-400";
    }
  };

  const getBorderColor = (categoryColor) => {
    const colorMap = {
      "text-cyan-400": "border-cyan-400/30",
      "text-orange-400": "border-orange-400/30",
      "text-blue-400": "border-blue-400/30",
      "text-pink-400": "border-pink-400/30",
      "text-green-400": "border-green-400/30",
      "text-yellow-400": "border-yellow-400/30",
      "text-indigo-400": "border-indigo-400/30",
      "text-purple-400": "border-purple-400/30",
      "text-emerald-400": "border-emerald-400/30",
    };
    return colorMap[categoryColor] || "border-green-400/30";
  };

  return (
    <>
      <section className="flex flex-col items-center justify-center mb-20">
        <div className="bg-black/30 backdrop-blur-lg border border-purple-500/50 rounded-3xl p-8 max-w-4xl w-full glow-box">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-8 text-center font-[Space_Grotesk] tracking-wide">
            🚀 NEWS & UPDATES
          </h2>

          {/* Email Signup Form - moved directly below title */}
          <div className="text-center mb-8">
            <p className="text-purple-300 mb-6">
              Never miss an update from the Cryptospace!
            </p>

            <form onSubmit={handleSignup} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 px-4 py-3 bg-purple-900/50 border border-cyan-400/50 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/50 glow-input"
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-8 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 glow-button disabled:opacity-50"
                >
                  {isLoading ? "Subscribing..." : "📧 Subscribe"}
                </button>
              </div>
              {message && (
                <div
                  className={`mt-4 p-3 rounded-xl text-center ${
                    message.includes("Successfully") || message.includes("🎉")
                      ? "bg-green-500/20 text-green-300"
                      : "bg-red-500/20 text-red-300"
                  }`}
                >
                  {message}
                </div>
              )}
            </form>
          </div>

          {/* Loading State */}
          {loadingArticles ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400"></div>
              <p className="text-purple-300 mt-2">Loading latest updates...</p>
            </div>
          ) : (
            /* News Articles */
            <div className="space-y-6">
              {articles.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-purple-300">No news updates available.</p>
                </div>
              ) : (
                articles.map((article) => {
                  const categoryColor =
                    article.category_color ||
                    getStatusColor(article.category_name);

                  return (
                    <div
                      key={article.id}
                      className={`bg-purple-900/40 border ${getBorderColor(categoryColor)} rounded-2xl p-6 glow-box`}
                    >
                      <div className="flex items-center mb-4">
                        <div
                          className={`w-3 h-3 ${categoryColor?.replace("text-", "bg-")} rounded-full mr-3`}
                        ></div>
                        <span
                          className={`${categoryColor} font-semibold text-sm uppercase`}
                        >
                          {article.category_name || "NEWS"}
                        </span>
                        <span className="text-purple-300 text-sm ml-auto">
                          {formatDate(
                            article.published_date || article.created_at,
                          )}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-3 font-[Space_Grotesk]">
                        {article.title}
                      </h3>

                      <p className="text-purple-100 leading-relaxed mb-4">
                        {article.excerpt}
                      </p>
                      <button
                        onClick={() => handleReadArticle(article)}
                        className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold py-2 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
                      >
                        📖 Read Article
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* Archives Button - centered underneath the articles */}
          <div className="mt-8 text-center">
            <a href="/newsarchives">
              <button className="bg-gradient-to-r from-slate-600 to-gray-600 hover:from-slate-700 hover:to-gray-700 text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 glow-button">
                📚 Archives
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* Article Modal Popup */}
      {isModalOpen && selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={closeModal}
          ></div>

          {/* Modal Content */}
          <div className="relative w-full max-w-4xl max-h-[90vh] bg-gradient-to-br from-slate-900/95 to-gray-900/95 backdrop-blur-lg border border-purple-500/50 rounded-3xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border-b border-purple-500/30 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-3 h-3 ${selectedArticle.category_color?.replace("text-", "bg-")} rounded-full`}
                  ></div>
                  <span
                    className={`${selectedArticle.category_color} font-semibold text-sm uppercase`}
                  >
                    {selectedArticle.category_name || "NEWS"}
                  </span>
                  <span className="text-purple-300 text-sm">
                    {formatDate(
                      selectedArticle.published_date ||
                        selectedArticle.created_at,
                    )}
                  </span>
                </div>
                <button
                  onClick={closeModal}
                  className="text-purple-300 hover:text-white transition-colors p-2 hover:bg-purple-600/20 rounded-xl"
                  aria-label="Close article"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-white mt-4 font-[Space_Grotesk]">
                {selectedArticle.title}
              </h2>
            </div>

            {/* Content */}
            <div className="p-6 max-h-[60vh] overflow-y-auto">
              <div className="text-purple-100 leading-relaxed text-lg whitespace-pre-line">
                {selectedArticle.content}
              </div>
            </div>

            {/* Footer */}
            <div className="bg-gradient-to-r from-purple-600/10 to-blue-600/10 border-t border-purple-500/30 p-6">
              <div className="flex justify-center">
                <button
                  onClick={closeModal}
                  className="bg-gradient-to-r from-gray-600 to-slate-600 hover:from-gray-700 hover:to-slate-700 text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105"
                >
                  📉 Close Article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
