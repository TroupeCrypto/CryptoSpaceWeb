import { useState } from "react";
import {
  Coins,
  TrendingUp,
  Flame,
  ChevronUp,
  ChevronDown,
  PieChart,
} from "lucide-react";

export function CoinStats() {
  const [isExpanded, setIsExpanded] = useState(false);

  // Updated data from the verification image (Sept 4, 2025)
  const formatNumber = (num) => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 4,
    }).format(num);
  };

  const formatPercentage = (percentage) => {
    return `${(percentage * 100).toFixed(4)}%`;
  };

  const stats = {
    totalMaxSupply: 1000000000,
    totalMinted: 3279061.7511,
    mintedPercentage: 0.003279,

    // Category 1: Reserves
    companyReserves: 1134227.6483,
    companyReservesPercent: 0.001134,
    artistReserves: 86364.79,
    artistReservesPercent: 0.000086,
    totalReserves: 1220592.4383,
    totalReservesPercent: 0.001221,

    // Category 2: Artist Deposits
    zigZagPersonal: 826843.876,
    zigZagPersonalPercent: 0.000827,
    zigZagLiquidity: 250087.462,
    zigZagLiquidityPercent: 0.00025,
    totalArtistHoldings: 1076931.338,
    totalArtistHoldingsPercent: 0.001077,

    // Category 3: Burn
    companyBurn: 243174.0597,
    companyBurnPercent: 0.000243,
    artistBurn: 83027.916,
    artistBurnPercent: 0.000083,
    totalBurned: 326201.9757,
    totalBurnedPercent: 0.000326,

    // Category 4: Capital & Trading
    companyCapital: 645335.0,
    companyCapitalPercent: 0.000645,
  };

  return (
    <div className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-lg border border-purple-500/30 rounded-2xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <PieChart className="w-6 h-6 text-purple-500" />
          <h2 className="text-xl font-bold text-white">
            TROUPECRYPTO TOKENOMICS
          </h2>
        </div>
      </div>

      {/* Quick Overview - Always Visible */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl p-4 border border-blue-400/30">
          <div className="text-blue-400 text-sm font-medium">Total Supply</div>
          <div className="text-white text-lg font-bold">1B TRC</div>
          <div className="text-blue-300 text-xs">Max Supply</div>
        </div>

        <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-xl p-4 border border-green-400/30">
          <div className="text-green-400 text-sm font-medium">Minted</div>
          <div className="text-white text-lg font-bold">
            {formatPercentage(stats.mintedPercentage)}
          </div>
          <div className="text-green-300 text-xs">
            {formatNumber(stats.totalMinted)} TRC
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-xl p-4 border border-red-400/30">
          <div className="text-red-400 text-sm font-medium">Burned</div>
          <div className="text-white text-lg font-bold">
            {formatPercentage(stats.totalBurnedPercent)}
          </div>
          <div className="text-red-300 text-xs">
            {formatNumber(stats.totalBurned)} TRC
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl p-4 border border-purple-400/30">
          <div className="text-purple-400 text-sm font-medium">Reserves</div>
          <div className="text-white text-lg font-bold">
            {formatPercentage(stats.totalReservesPercent)}
          </div>
          <div className="text-purple-300 text-xs">
            {formatNumber(stats.totalReserves)} TRC
          </div>
        </div>
      </div>

      {/* Always show Total Coins Minted */}
      <div className="bg-gradient-to-br from-blue-900/50 to-purple-900/50 border border-blue-500/30 rounded-2xl p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-4 h-4 rounded-full bg-blue-400"></div>
          <h3 className="text-lg font-bold text-blue-300 uppercase">
            Total Coins Minted
          </h3>
        </div>

        <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-600">
          <div className="text-center">
            <div className="text-blue-400 text-sm font-medium mb-2">
              Total Minted / Max Supply
            </div>
            <div className="text-3xl font-bold text-white mb-2">
              {formatNumber(stats.totalMinted)} /{" "}
              {formatNumber(stats.totalMaxSupply)}
            </div>
            <div className="text-blue-300 font-medium text-sm">
              TROUPECRYPTO ({formatPercentage(stats.mintedPercentage)})
            </div>
            <div className="text-gray-400 text-xs mt-2">
              📊 Daily Reserves Verification - Sept 4, 2025
            </div>
          </div>
        </div>
      </div>

      {/* Expand Button - centered below Total Coins Minted */}
      <div className="text-center mb-6">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 mx-auto transition-all duration-300 transform hover:scale-105"
        >
          {isExpanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
          {isExpanded ? "Hide Details" : "Show Details"}
        </button>
      </div>

      {isExpanded && (
        <>
          {/* Category 1: Reserves */}
          <div className="bg-gradient-to-br from-blue-900/50 to-indigo-900/50 border border-blue-500/30 rounded-2xl p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-5 h-5 text-blue-400" />
              <h3 className="text-lg font-bold text-blue-300 uppercase">
                Category 1: Reserves
              </h3>
            </div>

            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-800 to-blue-900 rounded-xl p-6 border border-blue-600">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-blue-200 text-sm font-medium">
                      Company Reserves (Buybacks)
                    </div>
                    <div className="text-2xl font-bold text-white">
                      {formatNumber(stats.companyReserves)} TRC
                    </div>
                    <div className="text-blue-300 text-sm">
                      {formatPercentage(stats.companyReservesPercent)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-teal-800 to-teal-900 rounded-xl p-6 border border-teal-600">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-teal-200 text-sm font-medium">
                      Artist Reserves (ZIG ZAG)
                    </div>
                    <div className="text-2xl font-bold text-white">
                      {formatNumber(stats.artistReserves)} TRC
                    </div>
                    <div className="text-teal-300 text-sm">
                      {formatPercentage(stats.artistReservesPercent)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-700 to-purple-700 rounded-xl p-6 border border-blue-500 border-2">
                <div className="text-center">
                  <div className="text-blue-200 text-sm font-medium mb-2">
                    Total Reserves
                  </div>
                  <div className="text-3xl font-bold text-white">
                    {formatNumber(stats.totalReserves)} TRC
                  </div>
                  <div className="text-blue-300 font-medium text-sm">
                    {formatPercentage(stats.totalReservesPercent)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Category 2: Artist Deposits */}
          <div className="bg-gradient-to-br from-green-900/50 to-emerald-900/50 border border-green-500/30 rounded-2xl p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-5 h-5 rounded-full bg-green-400"></div>
              <h3 className="text-lg font-bold text-green-300 uppercase">
                Category 2: Artist Deposits
              </h3>
            </div>

            <div className="space-y-4">
              <div className="bg-gradient-to-r from-green-800 to-green-900 rounded-xl p-6 border border-green-600">
                <div>
                  <div className="text-green-200 text-sm font-medium">
                    ZIG ZAG Personal Wallet
                  </div>
                  <div className="text-2xl font-bold text-white">
                    {formatNumber(stats.zigZagPersonal)} TRC
                  </div>
                  <div className="text-green-300 text-sm">
                    {formatPercentage(stats.zigZagPersonalPercent)}
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-emerald-800 to-emerald-900 rounded-xl p-6 border border-emerald-600">
                <div>
                  <div className="text-emerald-200 text-sm font-medium">
                    ZIG ZAG Liquidity Wallet
                  </div>
                  <div className="text-2xl font-bold text-white">
                    {formatNumber(stats.zigZagLiquidity)} TRC
                  </div>
                  <div className="text-emerald-300 text-sm">
                    {formatPercentage(stats.zigZagLiquidityPercent)}
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-700 to-teal-700 rounded-xl p-6 border border-green-500 border-2">
                <div className="text-center">
                  <div className="text-green-200 text-sm font-medium mb-2">
                    Total Artist Holdings
                  </div>
                  <div className="text-3xl font-bold text-white">
                    {formatNumber(stats.totalArtistHoldings)} TRC
                  </div>
                  <div className="text-green-300 font-medium text-sm">
                    {formatPercentage(stats.totalArtistHoldingsPercent)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Category 3: Burn */}
          <div className="bg-gradient-to-br from-red-900/50 to-orange-900/50 border border-orange-500/30 rounded-2xl p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <Flame className="w-5 h-5 text-orange-400" />
              <h3 className="text-lg font-bold text-orange-300 uppercase">
                Category 3: Burn
              </h3>
            </div>

            <div className="space-y-4">
              <div className="bg-gradient-to-r from-red-800 to-red-900 rounded-xl p-6 border border-red-600">
                <div>
                  <div className="text-red-200 text-sm font-medium">
                    Company Burn (Buybacks)
                  </div>
                  <div className="text-2xl font-bold text-white">
                    {formatNumber(stats.companyBurn)} TRC
                  </div>
                  <div className="text-red-300 text-sm">
                    {formatPercentage(stats.companyBurnPercent)}
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-orange-800 to-orange-900 rounded-xl p-6 border border-orange-600">
                <div>
                  <div className="text-orange-200 text-sm font-medium">
                    Artist Burn (Royalties)
                  </div>
                  <div className="text-2xl font-bold text-white">
                    {formatNumber(stats.artistBurn)} TRC
                  </div>
                  <div className="text-orange-300 text-sm">
                    {formatPercentage(stats.artistBurnPercent)}
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-red-700 to-orange-700 rounded-xl p-6 border border-red-500 border-2">
                <div className="text-center">
                  <div className="text-red-200 text-sm font-medium mb-2">
                    Total Burned
                  </div>
                  <div className="text-3xl font-bold text-white">
                    {formatNumber(stats.totalBurned)} TRC
                  </div>
                  <div className="text-red-300 font-medium text-sm">
                    {formatPercentage(stats.totalBurnedPercent)}
                  </div>
                  <div className="text-red-400/70 text-xs mt-2">
                    Permanently Removed
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Category 4: Capital & Trading */}
          <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Coins className="w-5 h-5 text-purple-400" />
              <h3 className="text-lg font-bold text-purple-300 uppercase">
                Category 4: Capital & Trading
              </h3>
            </div>

            <div className="bg-gradient-to-r from-purple-800 to-purple-900 rounded-xl p-6 border border-purple-600">
              <div className="text-center">
                <div className="text-purple-200 text-sm font-medium mb-2">
                  Company Holdings
                </div>
                <div className="text-3xl font-bold text-white">
                  {formatNumber(stats.companyCapital)} TRC
                </div>
                <div className="text-purple-300 font-medium text-sm">
                  {formatPercentage(stats.companyCapitalPercent)}
                </div>
                <div className="text-purple-400/70 text-xs mt-2">
                  Active Trading Capital
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
