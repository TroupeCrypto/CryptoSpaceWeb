import { TrendingUp, ChevronDown, Minimize2, Maximize2 } from "lucide-react";
import { formatTime, getHighLowLabels } from "./chartUtils";
import { timeframes } from "./timeframeConfig";
import { TokenDetails } from "./TokenDetails";

export function TrackerHeader({
  selectedTimeframe,
  lastUpdate,
  price,
  timeframeHighLow,
  change,
  onTimeframeChange,
  isCollapsed,
  setIsCollapsed,
  tokenData,
  loading,
  isMasterMinimized,
  setIsMasterMinimized,
  persistentPriceRecords,
}) {
  const highLowLabels = getHighLowLabels(selectedTimeframe);
  const currentHighLow = timeframeHighLow[selectedTimeframe];
  const currentTimeframe = timeframes[selectedTimeframe];

  // Use persistent price records instead of calculating from timeframes
  const allTimeHigh =
    Number(persistentPriceRecords?.allTimeHigh?.price) || 0.00000776;
  const allTimeLow =
    Number(persistentPriceRecords?.allTimeLow?.price) || 0.00000776;
  const allTimeHighDate =
    persistentPriceRecords?.allTimeHigh?.timestamp_achieved;
  const allTimeLowDate = persistentPriceRecords?.allTimeLow?.timestamp_achieved;

  // Calculate market cap (using total supply of 1,335,022.771 tokens)
  const totalSupply = 1335022.771;
  const marketCap = price * totalSupply;

  const formatMarketCap = (value) => {
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(2)}K`;
    }
    return `$${value.toFixed(2)}`;
  };

  // Format the date when the record was achieved
  const formatRecordDate = (date) => {
    if (!date) return "";
    const recordDate = new Date(date);
    const now = new Date();
    const diffTime = Math.abs(now - recordDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.ceil(diffDays / 30)} months ago`;
    return `${Math.ceil(diffDays / 365)} years ago`;
  };

  return (
    <div className="bg-gradient-to-br from-slate-900/90 to-gray-900/90 backdrop-blur-lg border border-slate-500/30 rounded-2xl p-6 mb-6 relative">
      {/* Master Minimize/Maximize Button - Top Right Corner */}
      <button
        onClick={() => setIsMasterMinimized(!isMasterMinimized)}
        className="absolute top-4 right-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-4 py-2 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg z-10 text-sm font-semibold"
      >
        {isMasterMinimized
          ? "maximize all coin stats"
          : "minimize all coin stats"}
      </button>

      <div className="text-center mt-16">
        <div className="flex items-center justify-center gap-2 mb-4">
          <TrendingUp className="w-6 h-6 text-cyan-400" />
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-cyan-400 mb-2">
              TroupeCrypto
            </h1>
            <h2 className="text-xl md:text-2xl font-semibold text-cyan-300">
              Business Plan + Concepts Test Coin
            </h2>
          </div>
        </div>

        {!isMasterMinimized && (
          <>
            <div className="text-cyan-300/70 text-sm mb-4">
              {selectedTimeframe === "live" ? "Live Update" : "Last Updated"}:{" "}
              {formatTime(lastUpdate, selectedTimeframe)}
            </div>

            <div className="text-4xl md:text-6xl font-bold text-green-400 mb-4">
              ${price.toFixed(8)}
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4 max-w-md mx-auto">
              <div className="bg-black/30 rounded-xl p-3">
                <div className="text-emerald-400 text-sm font-semibold">
                  All Time High
                </div>
                <div className="text-emerald-300 font-mono text-lg">
                  ${allTimeHigh.toFixed(8)}
                </div>
                {allTimeHighDate && (
                  <div className="text-emerald-400/70 text-xs mt-1">
                    {formatRecordDate(allTimeHighDate)}
                  </div>
                )}
              </div>
              <div className="bg-black/30 rounded-xl p-3">
                <div className="text-red-400 text-sm font-semibold">
                  All Time Low
                </div>
                <div className="text-red-300 font-mono text-lg">
                  ${allTimeLow.toFixed(8)}
                </div>
                {allTimeLowDate && (
                  <div className="text-red-400/70 text-xs mt-1">
                    {formatRecordDate(allTimeLowDate)}
                  </div>
                )}
              </div>
            </div>

            {/* Market Cap Section */}
            <div className="bg-black/30 rounded-xl p-3 mb-4 max-w-sm mx-auto">
              <div className="text-purple-400 text-sm font-semibold">
                Market Cap
              </div>
              <div className="text-purple-300 font-mono text-xl">
                Coming Soon
              </div>
            </div>

            <div
              className={`flex items-center justify-center gap-1 mb-6 ${
                change >= 0 ? "text-green-400" : "text-red-400"
              }`}
            >
              <TrendingUp
                className={`w-4 h-4 ${change < 0 ? "rotate-180" : ""}`}
              />
              <span>
                {change >= 0 ? "+" : ""}
                {change.toFixed(2)}% (
                {selectedTimeframe === "live"
                  ? "7.5min"
                  : currentTimeframe.label}
                )
              </span>
            </div>

            {/* Buy Crypto Button - centered below percentage */}
            <div className="mb-6">
              <a
                href="https://app.uniswap.org/swap/?chain=base&outputCurrency=0xc7e72e31DC0321d1eE1A574a516511aFffEd3B2F"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-4 px-12 rounded-2xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg glow-box"
              >
                ⭐ Buy Crypto
              </a>
            </div>

            {/* Show Details Button - centered below Buy Crypto */}
            <div className="mb-8">
              <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="flex items-center justify-center gap-2 mx-auto bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105"
              >
                {isCollapsed ? "Show" : "Hide"} Details
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    !isCollapsed ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {/* Token Details - appears directly below Show Details button when expanded */}
            {!isCollapsed && (
              <TokenDetails
                isVisible={true}
                lastUpdate={lastUpdate}
                tokenData={tokenData}
                loading={loading}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
