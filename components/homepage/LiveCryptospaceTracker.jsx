import { useState, useEffect } from "react";
import { ChevronDown, RefreshCw } from "lucide-react";
import { useCryptospaceTracker } from "../../hooks/useCryptospaceTracker";
import { TrackerHeader } from "./LiveCryptospaceTracker/TrackerHeader";
import { ChartArea } from "./LiveCryptospaceTracker/ChartArea";
import { TokenDetails } from "./LiveCryptospaceTracker/TokenDetails";
import { LiveTransactionFeed } from "./LiveTransactionFeed";
import { CoinStats } from "./CoinStats";

export function LiveCryptospaceTracker() {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [isTransactionFeedExpanded, setIsTransactionFeedExpanded] =
    useState(false);
  const [isMasterMinimized, setIsMasterMinimized] = useState(false);

  const {
    price,
    change,
    lastUpdate,
    timeframeHighLow,
    chartPoints,
    selectedPoint,
    setSelectedPoint,
    chartPriceRange,
    selectedTimeframe,
    handleTimeframeChange,
    handleChartClick,
    tokenData,
    loading,
    persistentPriceRecords,
  } = useCryptospaceTracker();

  return (
    <section className="px-4 py-8 mb-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-purple-900/90 to-blue-900/90 backdrop-blur-lg border border-purple-500/30 rounded-3xl p-8 glow-box">
          <TrackerHeader
            selectedTimeframe={selectedTimeframe}
            lastUpdate={lastUpdate}
            price={price}
            timeframeHighLow={timeframeHighLow}
            change={change}
            onTimeframeChange={handleTimeframeChange}
            isCollapsed={isCollapsed}
            setIsCollapsed={setIsCollapsed}
            tokenData={tokenData}
            loading={loading}
            isMasterMinimized={isMasterMinimized}
            setIsMasterMinimized={setIsMasterMinimized}
            persistentPriceRecords={persistentPriceRecords}
          />

          {!isMasterMinimized && (
            <>
              <ChartArea
                selectedTimeframe={selectedTimeframe}
                chartPriceRange={chartPriceRange}
                chartPoints={chartPoints}
                selectedPoint={selectedPoint}
                setSelectedPoint={setSelectedPoint}
                handleChartClick={handleChartClick}
                onTimeframeChange={handleTimeframeChange}
              />

              {/* Replace the broken TransactionFeed with the working LiveTransactionFeed */}
              <LiveTransactionFeed />

              {/* Add CoinStats section below LiveTransactionFeed */}
              <div className="mt-6">
                <CoinStats />
              </div>
            </>
          )}

          {isMasterMinimized && (
            <div className="mt-6 space-y-4">
              <div className="bg-black/30 rounded-xl p-4 text-center">
                <h3 className="text-cyan-400 text-lg font-semibold">
                  Live Price Chart
                </h3>
                <p className="text-cyan-300/70 text-sm">
                  (Real-time by the second)
                </p>
              </div>
              <div className="bg-black/30 rounded-xl p-4 text-center">
                <h3 className="text-purple-400 text-lg font-semibold">
                  LIVE TRANSACTION FEED
                </h3>
              </div>
              <div className="bg-black/30 rounded-xl p-4 text-center">
                <h3 className="text-green-400 text-lg font-semibold">
                  TOTAL COINS MINTED
                </h3>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
