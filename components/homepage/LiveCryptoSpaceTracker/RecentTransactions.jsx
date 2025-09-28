import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { TransactionItem } from "./TransactionItem";

const NoTransactions = ({ onSync, loading }) => (
  <div className="text-center py-8">
    <div className="text-gray-400 text-lg mb-4">No transactions found</div>
    <button
      onClick={onSync}
      disabled={loading}
      className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 disabled:opacity-50"
    >
      {loading ? "Syncing..." : "Sync Transactions"}
    </button>
  </div>
);

const MinimizedView = () => (
  <div className="text-center py-12">
    <div className="text-gray-400 text-lg mb-2">
      Transaction details available
    </div>
    <div className="text-gray-500 text-sm">
      Use the buttons above to view transaction history
    </div>
  </div>
);

const ExpandedView = ({
  transactions,
  onMinimize,
  onSync,
  loading,
  onSeeAll,
}) => {
  // Simple check - if we have an array with items, show them
  const hasTransactions =
    Array.isArray(transactions) && transactions.length > 0;

  if (!hasTransactions) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-400 text-lg mb-4">
          {loading ? "Loading transactions..." : "No transactions available"}
        </div>
        <button
          onClick={onSync}
          disabled={loading}
          className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 disabled:opacity-50"
        >
          {loading ? "Syncing..." : "Sync Transactions"}
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <span className="text-gray-300 text-sm">
          Recent Transactions ({transactions.length} found)
        </span>
        <button
          onClick={onSeeAll}
          className="text-cyan-400 hover:text-cyan-300 text-sm transition-colors underline"
        >
          View All →
        </button>
      </div>

      <div className="space-y-3">
        {transactions.slice(0, 8).map((tx, idx) => (
          <div
            key={tx.tx_hash || idx}
            className="bg-gray-800/30 rounded-xl p-4 border border-gray-600/20 hover:border-purple-500/30 transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <span className="text-lg">
                  {tx.transaction_type === "buy"
                    ? "📈"
                    : tx.transaction_type === "sell"
                      ? "📉"
                      : tx.transaction_type === "transfer"
                        ? "↔️"
                        : "⚡"}
                </span>
                <span
                  className={`font-bold text-sm ${
                    tx.transaction_type === "buy"
                      ? "text-green-400"
                      : tx.transaction_type === "sell"
                        ? "text-red-400"
                        : tx.transaction_type === "transfer"
                          ? "text-blue-400"
                          : "text-purple-400"
                  }`}
                >
                  {(tx.transaction_type || "unknown").toUpperCase()}
                </span>
                {tx.dex_platform && (
                  <span className="text-xs bg-purple-600 text-white px-2 py-1 rounded">
                    {tx.dex_platform}
                  </span>
                )}
              </div>
              <div className="text-right">
                <div className="text-white font-mono text-sm font-bold">
                  {Number(tx.token_amount || 0).toLocaleString()} TROUPE
                </div>
                {tx.usd_value && (
                  <div className="text-green-400 text-xs">
                    ${Number(tx.usd_value).toFixed(4)}
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <div className="text-gray-400 mb-1">From:</div>
                <div className="text-cyan-300 font-mono">
                  {tx.from_address
                    ? `${tx.from_address.substring(0, 10)}...${tx.from_address.substring(tx.from_address.length - 8)}`
                    : "N/A"}
                </div>
              </div>
              <div>
                <div className="text-gray-400 mb-1">To:</div>
                <div className="text-cyan-300 font-mono">
                  {tx.to_address
                    ? `${tx.to_address.substring(0, 10)}...${tx.to_address.substring(tx.to_address.length - 8)}`
                    : "N/A"}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-3 text-xs">
              <div className="text-gray-400">
                {tx.timestamp_created
                  ? new Date(tx.timestamp_created).toLocaleString()
                  : "Unknown time"}
              </div>
              {tx.tx_hash && (
                <a
                  href={`https://basescan.org/tx/${tx.tx_hash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-cyan-600 hover:bg-cyan-500 text-white px-3 py-1 rounded-lg font-semibold transition-all duration-200"
                >
                  View on BaseScan
                </a>
              )}
            </div>
          </div>
        ))}

        {transactions.length > 8 && (
          <div className="text-center pt-4">
            <div className="text-gray-400 text-sm mb-2">
              Showing 8 of {transactions.length} transactions
            </div>
            <button
              onClick={onSeeAll}
              className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:scale-105 transition-all text-sm"
            >
              View All {transactions.length} →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const AllTransactionsView = ({
  transactionsByDay,
  filter,
  onMinimize,
  onSync,
  loading,
  onRecent,
}) => {
  const [collapsedDays, setCollapsedDays] = useState({});

  const toggleDayCollapse = (date) => {
    setCollapsedDays((prev) => ({
      ...prev,
      [date]: !prev[date],
    }));
  };

  if (!transactionsByDay) {
    return (
      <div>
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-300 text-sm">All Transactions</span>
        </div>
        <NoTransactions onSync={onSync} loading={loading} />
      </div>
    );
  }

  const sortedDays = Object.entries(transactionsByDay).sort(
    ([dateA], [dateB]) => new Date(dateB) - new Date(dateA),
  );

  const filteredAndSortedDays = sortedDays
    .map(([date, txs]) => {
      const filteredTxs =
        filter === "all"
          ? txs
          : txs.filter((tx) => tx.transaction_type === filter);
      return [date, filteredTxs];
    })
    .filter(([, txs]) => txs.length > 0);

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <span className="text-gray-300 text-sm">All Transactions</span>
      </div>

      {filteredAndSortedDays.length > 0 ? (
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {filteredAndSortedDays.map(([date, dayTransactions]) => {
            const isCollapsed = collapsedDays[date];
            return (
              <div
                key={date}
                className="bg-gray-800/20 rounded-xl border border-gray-600/20"
              >
                <button
                  onClick={() => toggleDayCollapse(date)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-700/20 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{isCollapsed ? "📅" : "📂"}</span>
                    <span className="text-white font-semibold">
                      {new Date(date).toLocaleDateString("en-US", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                    <span className="text-cyan-400 text-sm">
                      ({dayTransactions.length} transactions)
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-400 transition-transform ${
                      !isCollapsed ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {!isCollapsed && (
                  <div className="p-4 pt-0 space-y-3">
                    {dayTransactions
                      .sort(
                        (a, b) =>
                          new Date(b.timestamp_created) -
                          new Date(a.timestamp_created),
                      )
                      .map((tx, idx) => (
                        <TransactionItem key={idx} tx={tx} isCompact={true} />
                      ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <NoTransactions onSync={onSync} loading={loading} />
      )}
    </div>
  );
};

export function RecentTransactions({
  transactionData,
  transactionFilter,
  onSync,
  loading,
}) {
  const [viewMode, setViewMode] = useState("minimized");

  // Debug logging
  console.log("DEBUG - RecentTransactions:", {
    transactionData,
    transactionFilter,
    hasStats: !!transactionData?.stats,
    hasTransactionsByDay: !!transactionData?.stats?.transactionsByDay,
    transactionsByDay: transactionData?.stats?.transactionsByDay,
  });

  const allTransactions = transactionData?.stats?.transactionsByDay
    ? Object.values(transactionData.stats.transactionsByDay)
        .flat()
        .sort(
          (a, b) =>
            new Date(b.timestamp_created) - new Date(a.timestamp_created),
        )
    : [];

  const filteredTransactions =
    transactionFilter === "all"
      ? allTransactions
      : allTransactions.filter(
          (tx) => tx.transaction_type === transactionFilter,
        );

  console.log("DEBUG - Processed transactions:", {
    allTransactionsCount: allTransactions.length,
    filteredTransactionsCount: filteredTransactions.length,
    transactionFilter,
    sampleTransaction: allTransactions[0],
  });

  return (
    <div className="bg-gray-900/50 rounded-2xl border border-gray-600/30 overflow-hidden">
      <div className="bg-gray-800/50 p-4 border-b border-gray-600/30">
        <div className="flex items-center justify-between">
          <h4 className="text-cyan-400 font-bold text-lg">
            Recent Transactions
          </h4>

          {/* Action buttons in header */}
          <div className="flex gap-2">
            {viewMode === "minimized" && (
              <>
                <button
                  onClick={() => setViewMode("expanded")}
                  className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 text-sm"
                >
                  📋 Expand
                </button>
                <button
                  onClick={() => setViewMode("seeAll")}
                  className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 text-sm"
                >
                  🔍 See All
                </button>
              </>
            )}

            {viewMode === "expanded" && (
              <>
                <button
                  onClick={() => setViewMode("seeAll")}
                  className="text-cyan-400 hover:text-cyan-300 text-sm transition-colors underline"
                >
                  See All →
                </button>
                <button
                  onClick={() => setViewMode("minimized")}
                  className="text-cyan-400 hover:text-cyan-300 text-sm transition-colors"
                >
                  ✕ Minimize
                </button>
              </>
            )}

            {viewMode === "seeAll" && (
              <>
                <button
                  onClick={() => setViewMode("expanded")}
                  className="text-cyan-400 hover:text-cyan-300 text-sm transition-colors underline"
                >
                  ← Recent
                </button>
                <button
                  onClick={() => setViewMode("minimized")}
                  className="text-cyan-400 hover:text-cyan-300 text-sm transition-colors"
                >
                  ✕ Minimize
                </button>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="p-4">
        {viewMode === "minimized" && <MinimizedView />}
        {viewMode === "expanded" && (
          <ExpandedView
            transactions={filteredTransactions}
            onMinimize={() => setViewMode("minimized")}
            onSeeAll={() => setViewMode("seeAll")}
            onSync={onSync}
            loading={loading}
          />
        )}
        {viewMode === "seeAll" && (
          <AllTransactionsView
            transactionsByDay={transactionData?.stats?.transactionsByDay}
            filter={transactionFilter}
            onMinimize={() => setViewMode("minimized")}
            onRecent={() => setViewMode("expanded")}
            onSync={onSync}
            loading={loading}
          />
        )}
      </div>
    </div>
  );
}
