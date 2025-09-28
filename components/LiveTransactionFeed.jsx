import { useState, useEffect } from "react";
import {
  RefreshCw,
  TrendingUp,
  TrendingDown,
  ArrowRightLeft,
  Flame,
  ChevronUp,
  ChevronDown,
} from "lucide-react";

export function LiveTransactionFeed() {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [stats, setStats] = useState({
    totalBuys: 0,
    totalSells: 0,
    totalTransfers: 0,
    totalBurns: 0,
    totalTxs: 0,
    recentTxs: 0,
  });
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [filter, setFilter] = useState("ALL");
  const [lastUpdate, setLastUpdate] = useState(null);
  const [isCollapsed, setIsCollapsed] = useState(true);

  // Fetch all transaction data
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
          },
        );

        // Sort by timestamp descending (newest first)
        allTransactions.sort(
          (a, b) =>
            new Date(b.timestamp_created) - new Date(a.timestamp_created),
        );

        setTransactions(allTransactions);
        setFilteredTransactions(allTransactions);

        // Calculate stats
        const buys = allTransactions.filter(
          (tx) => tx.transaction_type === "buy",
        ).length;
        const sells = allTransactions.filter(
          (tx) => tx.transaction_type === "sell",
        ).length;
        const transfers = allTransactions.filter(
          (tx) => tx.transaction_type === "transfer",
        ).length;
        const burns = allTransactions.filter(
          (tx) => tx.transaction_type === "burn",
        ).length;

        // Recent transactions (last 24 hours)
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const recentTxs = allTransactions.filter(
          (tx) => new Date(tx.timestamp_created) > yesterday,
        ).length;

        setStats({
          totalBuys: buys,
          totalSells: sells,
          totalTransfers: transfers,
          totalBurns: burns,
          totalTxs: allTransactions.length,
          recentTxs,
        });

        setLastUpdate(new Date(data.sync.timestamp));
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching transaction data:", error);
    }
    setSyncing(false);
  };

  // Filter transactions based on selected filter
  useEffect(() => {
    if (filter === "ALL") {
      setFilteredTransactions(transactions);
    } else {
      setFilteredTransactions(
        transactions.filter(
          (tx) => tx.transaction_type === filter.toLowerCase(),
        ),
      );
    }
  }, [filter, transactions]);

  // Initial load
  useEffect(() => {
    fetchTransactionData();
  }, []);

  const formatAddress = (address) => {
    if (!address) return "N/A";
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return "";
    const date = new Date(timestamp);
    return date.toLocaleTimeString();
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return "";
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString();
    }
  };

  const getTransactionIcon = (type) => {
    switch (type) {
      case "buy":
        return <TrendingUp className="w-4 h-4" />;
      case "sell":
        return <TrendingDown className="w-4 h-4" />;
      case "burn":
        return <Flame className="w-4 h-4" />;
      default:
        return <ArrowRightLeft className="w-4 h-4" />;
    }
  };

  const getTransactionColor = (type) => {
    switch (type) {
      case "buy":
        return "text-green-400";
      case "sell":
        return "text-red-400";
      case "burn":
        return "text-orange-400";
      default:
        return "text-blue-400";
    }
  };

  const getFilterButtonStyle = (filterType) => {
    const isActive = filter === filterType;
    if (isActive) {
      return "bg-teal-500 text-white px-4 py-2 rounded-full text-sm font-medium";
    }
    return "text-gray-300 hover:text-white px-4 py-2 text-sm font-medium cursor-pointer";
  };

  // Group transactions by date
  const groupTransactionsByDate = (transactions) => {
    const groups = {};
    transactions.forEach((tx) => {
      const dateKey = new Date(tx.timestamp_created).toDateString();
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(tx);
    });
    return groups;
  };

  const groupedTransactions = groupTransactionsByDate(filteredTransactions);

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-lg border border-teal-500/30 rounded-2xl p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-slate-700 rounded w-64"></div>
          <div className="grid grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-20 bg-slate-700 rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-lg border border-teal-500/30 rounded-2xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Flame className="w-6 h-6 text-orange-500" />
          <h2 className="text-xl font-bold text-white">
            LIVE TRANSACTION FEED
          </h2>
        </div>
        {/* Only sync button in header */}
        <button
          onClick={fetchTransactionData}
          disabled={syncing}
          className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${syncing ? "animate-spin" : ""}`} />
          {syncing ? "Syncing..." : "Sync"}
        </button>
      </div>

      {/* Filter Buttons - show in both minimized and expanded states */}
      <div className="flex items-center gap-2 mb-6">
        {["ALL", "BUY", "SELL", "TRANSFER", "BURN"].map((filterType) => (
          <button
            key={filterType}
            onClick={() => setFilter(filterType)}
            className={getFilterButtonStyle(filterType)}
          >
            {filterType}
          </button>
        ))}
      </div>

      {/* Stats Cards - show in both minimized and expanded states */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <div className="text-sm text-gray-400 mb-1">Total</div>
          <div className="text-2xl font-bold text-white">{stats.totalTxs}</div>
        </div>
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <div className="text-sm text-gray-400 mb-1">Recent</div>
          <div className="text-2xl font-bold text-white">{stats.recentTxs}</div>
        </div>
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <div className="text-sm text-gray-400 mb-1">Last Sync</div>
          <div className="text-lg font-medium text-white">
            {lastUpdate ? lastUpdate.toLocaleTimeString() : "Never"}
          </div>
        </div>
      </div>

      {/* Transactions List - only show when expanded */}
      {!isCollapsed && (
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {Object.keys(groupedTransactions).length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              No transactions found for the selected filter
            </div>
          ) : (
            Object.entries(groupedTransactions).map(
              ([dateKey, dayTransactions]) => (
                <div
                  key={dateKey}
                  className="bg-slate-800/30 rounded-xl overflow-hidden"
                >
                  <div className="bg-teal-600/20 px-4 py-3 border-b border-slate-700">
                    <h3 className="text-teal-400 font-medium">
                      {formatDate(dayTransactions[0].timestamp_created)} (
                      {dayTransactions.length} transactions)
                    </h3>
                  </div>
                  <div className="divide-y divide-slate-700">
                    {dayTransactions.slice(0, 10).map((tx, index) => (
                      <div
                        key={tx.tx_hash}
                        className="p-4 hover:bg-slate-700/30"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div
                              className={`p-2 rounded-lg bg-slate-700 ${getTransactionColor(tx.transaction_type)}`}
                            >
                              {getTransactionIcon(tx.transaction_type)}
                            </div>
                            <div>
                              <div
                                className={`text-sm font-medium uppercase ${getTransactionColor(tx.transaction_type)}`}
                              >
                                {tx.transaction_type}
                              </div>
                              <div className="text-xs text-gray-400">
                                Time: {formatTime(tx.timestamp_created)}
                              </div>
                              <div className="text-xs text-gray-500 font-mono">
                                Hash: {formatAddress(tx.tx_hash)}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-white font-medium">
                              {tx.token_amount
                                ? `${Number(tx.token_amount).toLocaleString(
                                    undefined,
                                    {
                                      maximumFractionDigits:
                                        tx.token_amount > 1000 ? 0 : 4,
                                    },
                                  )} TROUPE`
                                : "N/A"}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ),
            )
          )}
        </div>
      )}

      {/* Expand button at bottom center when collapsed - styled to match sync button */}
      {isCollapsed && (
        <div className="flex justify-center mt-4">
          <button
            onClick={() => setIsCollapsed(false)}
            className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2"
          >
            <ChevronDown className="w-4 h-4" />
            Expand
          </button>
        </div>
      )}

      {/* Collapse button when expanded */}
      {!isCollapsed && (
        <div className="flex justify-center mt-4">
          <button
            onClick={() => setIsCollapsed(true)}
            className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2"
          >
            <ChevronUp className="w-4 h-4" />
            Collapse
          </button>
        </div>
      )}
    </div>
  );
}
