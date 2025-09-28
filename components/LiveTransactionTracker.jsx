import { useState, useEffect } from "react";
import { RefreshCw, Info, TrendingUp, TrendingDown, ArrowRightLeft, Flame } from "lucide-react";

export function LiveTransactionTracker() {
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState({
    totalBuys: 0,
    totalSells: 0,
    totalTransfers: 0,
    totalTxs: 0,
  });
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [activeFilter, setActiveFilter] = useState("burn");
  const [lastUpdate, setLastUpdate] = useState(null);

  // Fetch transaction data
  const fetchTransactionData = async () => {
    setSyncing(true);
    try {
      const response = await fetch("/api/auto-sync-transactions?force=true");
      if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        // Flatten all transactions from all days
        const allTransactions = [];
        Object.values(data.stats.transactionsByDay || {}).forEach(
          (dayTransactions) => {
            allTransactions.push(...dayTransactions);
          }
        );

        // Sort by timestamp descending (newest first)
        allTransactions.sort(
          (a, b) =>
            new Date(b.timestamp_created) - new Date(a.timestamp_created)
        );

        setTransactions(allTransactions);

        // Calculate stats
        const buys = allTransactions.filter(
          (tx) => tx.transaction_type === "buy"
        ).length;
        const sells = allTransactions.filter(
          (tx) => tx.transaction_type === "sell"
        ).length;
        const transfers = allTransactions.filter(
          (tx) => tx.transaction_type === "transfer"
        ).length;

        setStats({
          totalBuys: buys,
          totalSells: sells,
          totalTransfers: transfers,
          totalTxs: allTransactions.length,
        });

        setLastUpdate(new Date(data.sync.timestamp));
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching transaction data:", error);
    }
    setSyncing(false);
  };

  // Initial load
  useEffect(() => {
    fetchTransactionData();
  }, []);

  const handleMoreInfo = () => {
    alert("Live Transaction Tracker monitors all TROUPE token transactions on the Base network in real-time. Data is automatically synced every few minutes.");
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-purple-900/90 to-blue-900/90 backdrop-blur-lg border border-purple-500/30 rounded-3xl p-8 glow-box">
        <div className="animate-pulse space-y-4">
          <div className="h-16 bg-black/30 rounded-xl"></div>
          <div className="grid grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-20 bg-black/30 rounded-xl"></div>
            ))}
          </div>
          <div className="flex gap-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-10 w-20 bg-black/30 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-purple-900/90 to-blue-900/90 backdrop-blur-lg border border-purple-500/30 rounded-3xl p-8 glow-box">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white font-[Space_Grotesk] tracking-wide">
              LIVE TRANSACTION TRACKER
            </h2>
            <div className="flex items-center gap-3">
              <button
                onClick={fetchTransactionData}
                disabled={syncing}
                className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-2 rounded-xl font-semibold transition-all duration-300 disabled:opacity-50 text-sm"
              >
                <RefreshCw
                  className={`w-4 h-4 ${syncing ? "animate-spin" : ""}`}
                />
                {syncing ? "Syncing..." : "Sync Now"}
              </button>
              <button
                onClick={handleMoreInfo}
                className="flex items-center gap-2 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white px-4 py-2 rounded-xl font-semibold transition-all duration-300 text-sm"
              >
                <Info className="w-4 h-4" />
                More Info
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {/* Total Buys - Green */}
            <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 rounded-2xl p-6 text-center border border-green-400/30">
              <div className="text-2xl md:text-3xl font-bold text-green-400 font-mono">
                {stats.totalBuys}
              </div>
              <div className="text-sm text-green-300 font-medium mt-1">
                Total Buys
              </div>
            </div>

            {/* Total Sells - Red */}
            <div className="bg-gradient-to-br from-red-500/20 to-red-600/20 rounded-2xl p-6 text-center border border-red-400/30">
              <div className="text-2xl md:text-3xl font-bold text-red-400 font-mono">
                {stats.totalSells}
              </div>
              <div className="text-sm text-red-300 font-medium mt-1">
                Total Sells
              </div>
            </div>

            {/* Transfers - Blue */}
            <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-2xl p-6 text-center border border-blue-400/30">
              <div className="text-2xl md:text-3xl font-bold text-blue-400 font-mono">
                {stats.totalTransfers}
              </div>
              <div className="text-sm text-blue-300 font-medium mt-1">
                Transfers
              </div>
            </div>

            {/* Total Txs - Purple */}
            <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-2xl p-6 text-center border border-purple-400/30">
              <div className="text-2xl md:text-3xl font-bold text-purple-400 font-mono">
                {stats.totalTxs}
              </div>
              <div className="text-sm text-purple-300 font-medium mt-1">
                Total Txs
              </div>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              { key: "all", label: "All", color: "bg-gray-600/30 text-gray-300 border-gray-500/50 hover:bg-gray-500/40" },
              { key: "buy", label: "Buy", color: "bg-gray-600/30 text-gray-300 border-gray-500/50 hover:bg-gray-500/40" },
              { key: "sell", label: "Sell", color: "bg-gray-600/30 text-gray-300 border-gray-500/50 hover:bg-gray-500/40" },
              { key: "transfer", label: "Transfer", color: "bg-gray-600/30 text-gray-300 border-gray-500/50 hover:bg-gray-500/40" },
              { key: "burn", label: "Burn", color: "bg-gradient-to-r from-teal-500 to-teal-600 text-white border-teal-400/50" },
            ].map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`px-6 py-3 rounded-xl font-semibold border transition-all duration-300 transform hover:scale-105 ${
                  activeFilter === filter.key
                    ? filter.color
                    : "bg-gray-600/30 text-gray-300 border-gray-500/50 hover:bg-gray-500/40"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Last Update Info */}
          {lastUpdate && (
            <div className="mt-6 pt-4 border-t border-purple-400/20 text-center">
              <p className="text-xs text-purple-300/70">
                Last updated: {lastUpdate.toLocaleTimeString()} • 
                Monitoring Base network • Auto-sync enabled
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}