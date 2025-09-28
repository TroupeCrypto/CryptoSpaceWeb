import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { useTransactionData } from "../../../hooks/useTransactionData";
import { TransactionStats } from "./TransactionStats";
import { TransactionFilter } from "./TransactionFilter";
import { RecentTransactions } from "./RecentTransactions";

export function TransactionFeed({
  isMinimized = false,
  showHeaderSync = false,
}) {
  const { transactionData, loadingTransactions, fetchTransactionData } =
    useTransactionData();
  const [transactionFilter, setTransactionFilter] = useState("all");

  return (
    <div>
      {/* Stats Cards - always visible */}
      <TransactionStats transactionData={transactionData} />

      {/* Manual Refresh Button */}
      <div className="flex justify-end mt-4">
        <button
          onClick={fetchTransactionData}
          disabled={loadingTransactions}
          className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-2 rounded-lg font-semibold hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100 text-xs"
          title="Refresh transaction data"
        >
          <RefreshCw
            className={`w-3 h-3 ${loadingTransactions ? "animate-spin" : ""}`}
          />
          {loadingTransactions ? "Syncing..." : "Refresh Stats"}
        </button>
      </div>

      {/* Filter Buttons - always visible */}
      <div className="mt-4">
        <TransactionFilter
          currentFilter={transactionFilter}
          onFilterChange={setTransactionFilter}
        />
      </div>

      {/* Recent Transactions - only show when not minimized */}
      {!isMinimized && (
        <RecentTransactions
          transactionData={transactionData}
          transactionFilter={transactionFilter}
          onSync={fetchTransactionData}
          loading={loadingTransactions}
        />
      )}
    </div>
  );
}
