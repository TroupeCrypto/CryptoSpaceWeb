import { formatTime } from "./chartUtils";
import { useLiveTokenData } from "../../../hooks/useLiveTokenData";

export function TokenDetails({ isVisible, lastUpdate, tokenData, loading }) {
  const {
    data: liveData,
    loading: liveLoading,
    error: liveError,
    isLive,
  } = useLiveTokenData();

  if (!isVisible) {
    return null;
  }

  if (loading || liveLoading) {
    return (
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-black/30 rounded-2xl p-6">
          <div className="animate-pulse">
            <div className="h-6 bg-gray-600 rounded mb-4"></div>
            <div className="space-y-3">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="flex justify-between">
                  <div className="h-4 bg-gray-600 rounded w-1/3"></div>
                  <div className="h-4 bg-gray-600 rounded w-1/4"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="bg-black/30 rounded-2xl p-6">
            <div className="animate-pulse">
              <div className="h-6 bg-gray-600 rounded mb-4"></div>
              <div className="space-y-3">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-4 bg-gray-600 rounded"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Use live data if available, otherwise fallback to tokenData
  const displayData = liveData || tokenData;
  const totalSupply = 1000000000; // 1 billion tokens

  const formatPrice = (price) => {
    if (!price) return "N/A";
    if (price < 0.000001) return price.toFixed(12);
    if (price < 0.001) return price.toFixed(8);
    return price.toFixed(6);
  };

  const formatMarketCap = (marketCap) => {
    if (!marketCap) return "N/A";
    if (marketCap >= 1000000) {
      return `$${(marketCap / 1000000).toFixed(2)}M`;
    }
    if (marketCap >= 1000) {
      return `$${(marketCap / 1000).toFixed(2)}K`;
    }
    return `$${marketCap.toFixed(2)}`;
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-black/30 rounded-2xl p-6">
        <h3 className="text-cyan-400 text-lg font-semibold mb-4 text-center flex items-center justify-center gap-2">
          Token Information
          {isLive && (
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
          )}
          {liveError && (
            <span className="w-2 h-2 bg-red-400 rounded-full"></span>
          )}
        </h3>

        {liveError && (
          <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-3 mb-4 text-center">
            <p className="text-red-300 text-sm">{liveError}</p>
          </div>
        )}

        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-300">Market Cap:</span>
            <span className="text-white font-medium">
              {liveData?.marketCap
                ? formatMarketCap(liveData.marketCap)
                : "Coming Soon"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-300">Total Supply:</span>
            <span className="text-white font-medium">
              1 Billion (1,000,000,000)
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-300">Price (ETH):</span>
            <span className="text-white font-medium">
              {liveData?.priceETH
                ? `${formatPrice(liveData.priceETH)} ETH`
                : "Coming Soon"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-300">Price (USD):</span>
            <span className="text-white font-medium">
              {liveData?.priceUSD
                ? `$${formatPrice(liveData.priceUSD)}`
                : "Coming Soon"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-300">24h Change:</span>
            <span
              className={`font-medium ${
                liveData?.change24h
                  ? liveData.change24h >= 0
                    ? "text-green-400"
                    : "text-red-400"
                  : "text-white"
              }`}
            >
              {liveData?.change24h
                ? `${liveData.change24h >= 0 ? "+" : ""}${liveData.change24h.toFixed(2)}%`
                : "Coming Soon"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-300">24h Volume:</span>
            <span className="text-white font-medium">
              {liveData?.volume24h
                ? `$${liveData.volume24h.toLocaleString()}`
                : "Coming Soon"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-300">Network:</span>
            <span className="text-blue-400 font-medium">Base</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-300">Last Update:</span>
            <span className="text-green-400 font-medium">
              {liveData?.lastUpdated
                ? new Date(liveData.lastUpdated).toLocaleTimeString()
                : formatTime(lastUpdate, "details")}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-black/30 rounded-2xl p-6">
          <h3 className="text-green-400 text-lg font-semibold mb-4 text-center">
            Contract Details
          </h3>
          <div className="space-y-3">
            <div>
              <span className="text-gray-300 block mb-1">
                Contract Address:
              </span>
              <div className="flex items-center gap-2">
                <code className="text-xs text-white bg-black/50 p-2 rounded font-mono flex-1 overflow-hidden">
                  0xc7e72e31dc0321d1ee1a574a516511afffed3b2f
                </code>
                <button
                  className="text-gray-400 hover:text-white"
                  onClick={() =>
                    navigator.clipboard?.writeText(
                      "0xc7e72e31dc0321d1ee1a574a516511afffed3b2f",
                    )
                  }
                  title="Copy address"
                >
                  📋
                </button>
                <a
                  href="https://basescan.org/address/0xc7e72e31dc0321d1ee1a574a516511afffed3b2f"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white"
                  title="View on Basescan"
                >
                  🔗
                </a>
              </div>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Name:</span>
              <span className="text-white font-medium">TroupeCrypto</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Symbol:</span>
              <span className="text-white font-medium">
                {liveData?.symbol || "TROUPECRYPTO"}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-black/30 rounded-2xl p-6">
          <h3 className="text-yellow-400 text-lg font-semibold mb-4 text-center">
            Real-Time Data
          </h3>
          <div className="text-center space-y-2">
            <div>
              <span className="text-gray-300 block mb-1">Data Source:</span>
              <span className="text-white font-medium">
                {liveData?.dataSource || "Base Network"}
              </span>
            </div>
            <div>
              <span className="text-gray-300 block mb-1">ETH Price:</span>
              <span className="text-white font-medium">
                ${tokenData?.ethPrice?.toFixed(2) || "N/A"}
              </span>
            </div>
            <div>
              <span className="text-gray-300 block mb-1 text-xs">
                {isLive
                  ? "✅ Live pricing from CoinGecko API"
                  : "⏳ Fetching live market data..."}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
