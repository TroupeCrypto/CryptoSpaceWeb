"use client";

import { useState, useEffect } from "react";
import { Activity, TrendingUp, TrendingDown, ArrowUpRight, RefreshCw } from "lucide-react";

export function TransactionTracker() {
  const [transactions, setTransactions] = useState([]);
  const [statistics, setStatistics] = useState({});
  const [recentActivity, setRecentActivity] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [lastSync, setLastSync] = useState(null);

  // Format numbers for display
  const fmt = (n) => Number(n).toLocaleString(undefined, { maximumFractionDigits: 6 });
  const fmtTime = (timestamp) => {
    if (!timestamp) return 'Unknown';
    const date = new Date(timestamp);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Fetch transactions from API
  const fetchTransactions = async (type = null, timeframe = null) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      params.append('limit', '20');
      if (type && type !== 'all') params.append('type', type);
      if (timeframe) params.append('timeframe', timeframe);

      const response = await fetch(`/api/transactions?${params}`);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      setTransactions(data.transactions || []);
      setStatistics(data.statistics || {});
      setRecentActivity(data.recentActivity || []);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Sync transactions with blockchain
  const syncTransactions = async () => {
    setIsSyncing(true);
    try {
      const response = await fetch('/api/sync-transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pages: 3, force: true })
      });

      const result = await response.json();
      if (result.success) {
        setLastSync(new Date());
        // Refresh the transaction list
        await fetchTransactions(selectedFilter === 'all' ? null : selectedFilter);
      }
    } catch (error) {
      console.error('Error syncing transactions:', error);
    } finally {
      setIsSyncing(false);
    }
  };

  // Load transactions on component mount
  useEffect(() => {
    fetchTransactions();
  }, []);

  // Handle filter changes
  const handleFilterChange = (filter) => {
    setSelectedFilter(filter);
    fetchTransactions(filter === 'all' ? null : filter);
  };

  const getTransactionIcon = (type) => {
    switch (type) {
      case 'buy':
        return <TrendingUp className="text-green-400" size={16} />;
      case 'sell':
        return <TrendingDown className="text-red-400" size={16} />;
      case 'transfer':
        return <ArrowUpRight className="text-blue-400" size={16} />;
      default:
        return <Activity className="text-purple-400" size={16} />;
    }
  };

  const getTransactionColor = (type) => {
    switch (type) {
      case 'buy':
        return 'text-green-400 bg-green-900/20 border-green-400/30';
      case 'sell':
        return 'text-red-400 bg-red-900/20 border-red-400/30';
      case 'transfer':
        return 'text-blue-400 bg-blue-900/20 border-blue-400/30';
      default:
        return 'text-purple-400 bg-purple-900/20 border-purple-400/30';
    }
  };

  return (
    <section className="flex flex-col items-center justify-center">
      <div className="bg-black/30 backdrop-blur-lg border border-cyan-500/50 rounded-3xl p-8 max-w-6xl w-full glow-box">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent font-[Space_Grotesk] tracking-wide mb-4 md:mb-0">
            📊 LIVE TRANSACTION TRACKER
          </h2>
          
          <div className="flex items-center gap-4">
            <button
              onClick={syncTransactions}
              disabled={isSyncing}
              className="flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 disabled:opacity-50 text-white font-semibold py-2 px-4 rounded-xl transition-all duration-300"
            >
              <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
              {isSyncing ? 'Syncing...' : 'Sync Now'}
            </button>
          </div>
        </div>

        {/* Statistics Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-r from-green-900/60 to-emerald-900/60 rounded-2xl border border-green-400/30 p-4 text-center">
            <div className="text-green-400 font-semibold text-sm">Total Buys</div>
            <div className="text-2xl font-mono text-green-300 font-bold">
              {statistics.total_buys || 0}
            </div>
            <div className="text-green-300/70 text-xs">
              {fmt(statistics.total_bought || 0)} Tokens
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-900/60 to-pink-900/60 rounded-2xl border border-red-400/30 p-4 text-center">
            <div className="text-red-400 font-semibold text-sm">Total Sells</div>
            <div className="text-2xl font-mono text-red-300 font-bold">
              {statistics.total_sells || 0}
            </div>
            <div className="text-red-300/70 text-xs">
              {fmt(statistics.total_sold || 0)} Tokens
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-900/60 to-indigo-900/60 rounded-2xl border border-blue-400/30 p-4 text-center">
            <div className="text-blue-400 font-semibold text-sm">Transfers</div>
            <div className="text-2xl font-mono text-blue-300 font-bold">
              {statistics.total_transfers || 0}
            </div>
            <div className="text-blue-300/70 text-xs">Token Transfers</div>
          </div>

          <div className="bg-gradient-to-r from-purple-900/60 to-violet-900/60 rounded-2xl border border-purple-400/30 p-4 text-center">
            <div className="text-purple-400 font-semibold text-sm">Total Txs</div>
            <div className="text-2xl font-mono text-purple-300 font-bold">
              {statistics.total_transactions || 0}
            </div>
            <div className="text-purple-300/70 text-xs">All Activity</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {['all', 'buy', 'sell', 'transfer'].map((filter) => (
            <button
              key={filter}
              onClick={() => handleFilterChange(filter)}
              className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-300 ${
                selectedFilter === filter
                  ? 'bg-cyan-600 text-white'
                  : 'bg-black/40 text-cyan-300 hover:bg-cyan-600/20 border border-cyan-400/30'
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>

        {/* Transaction List */}
        <div className="bg-black/40 rounded-2xl border border-cyan-400/20 overflow-hidden">
          <div className="p-4 border-b border-cyan-400/20">
            <div className="text-cyan-400 font-semibold">Recent Transactions</div>
            {lastSync && (
              <div className="text-cyan-300/70 text-xs">
                Last synced: {fmtTime(lastSync)}
              </div>
            )}
          </div>

          <div className="max-h-96 overflow-y-auto">
            {isLoading ? (
              <div className="p-8 text-center">
                <div className="text-cyan-300/70">Loading transactions...</div>
              </div>
            ) : transactions.length === 0 ? (
              <div className="p-8 text-center">
                <div className="text-cyan-300/70 mb-4">No transactions found</div>
                <button
                  onClick={syncTransactions}
                  className="bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-2 px-4 rounded-xl transition-all duration-300"
                >
                  Sync Transactions
                </button>
              </div>
            ) : (
              <div className="divide-y divide-cyan-400/10">
                {transactions.map((tx, index) => (
                  <div key={tx.tx_hash || index} className="p-4 hover:bg-cyan-900/10 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`flex items-center justify-center w-8 h-8 rounded-full border ${getTransactionColor(tx.transaction_type)}`}>
                          {getTransactionIcon(tx.transaction_type)}
                        </div>
                        
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-cyan-300 font-semibold capitalize">
                              {tx.transaction_type}
                            </span>
                            {tx.dex_platform && (
                              <span className="text-xs bg-purple-600/30 text-purple-300 px-2 py-1 rounded">
                                {tx.dex_platform}
                              </span>
                            )}
                          </div>
                          
                          <div className="text-xs text-cyan-300/70">
                            {fmtTime(tx.timestamp_created)}
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        {tx.token_amount && (
                          <div className="text-cyan-300 font-mono">
                            {fmt(tx.token_amount)} TROUPE
                          </div>
                        )}
                        
                        <div className="text-xs text-cyan-300/70">
                          {tx.from_address_short} → {tx.to_address_short}
                        </div>
                        
                        {tx.etherscan_url && (
                          <a
                            href={tx.etherscan_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-cyan-400 hover:text-cyan-300 underline"
                          >
                            View on BaseScan
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recent Activity Summary */}
        {recentActivity.length > 0 && (
          <div className="mt-6 bg-black/40 rounded-2xl border border-cyan-400/20 p-4">
            <div className="text-cyan-400 font-semibold mb-4">24h Activity Summary</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recentActivity.map((activity) => (
                <div key={activity.transaction_type} className="text-center">
                  <div className="text-cyan-300/70 text-sm capitalize">{activity.transaction_type}</div>
                  <div className="text-cyan-300 font-mono text-lg">{activity.count}</div>
                  <div className="text-cyan-300/60 text-xs">
                    {fmt(activity.total_amount || 0)} tokens
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}