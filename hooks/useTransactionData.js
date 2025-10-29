import { useState, useEffect } from "react";

/**
 * Custom hook for fetching transaction data
 * This is a stub implementation that can be enhanced later
 */
export function useTransactionData() {
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState({
    totalBuys: 0,
    totalSells: 0,
    totalTransfers: 0,
    totalTxs: 0,
  });
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    // Simulate loading state
    const timer = setTimeout(() => {
      setLoading(false);
      // No transactions available yet
      setTransactions([]);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const refresh = async () => {
    setSyncing(true);
    // Stub - no actual refresh implemented yet
    setTimeout(() => {
      setSyncing(false);
    }, 1000);
  };

  return {
    transactions,
    stats,
    loading,
    syncing,
    refresh,
  };
}
