export function TransactionStats({ transactionData }) {
    const allTransactions = transactionData?.stats?.transactionsByDay
        ? Object.values(transactionData.stats.transactionsByDay).flat()
        : [];

    const buys = allTransactions.filter(tx => tx.transaction_type === "buy");
    const sells = allTransactions.filter(tx => tx.transaction_type === "sell");
    const transfers = allTransactions.filter(tx => tx.transaction_type === "transfer");

    const buyTokenAmount = buys.reduce((sum, tx) => sum + (Number(tx.token_amount) || 0), 0);
    const sellTokenAmount = sells.reduce((sum, tx) => sum + (Number(tx.token_amount) || 0), 0);

    return (
        <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl p-4 border border-green-400/30">
                <div className="text-green-200 font-semibold text-sm mb-1">Total Buys</div>
                <div className="text-2xl font-bold text-white mb-1">{buys.length}</div>
                <div className="text-green-300 text-xs">{Math.round(buyTokenAmount)} Tokens</div>
            </div>

            <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-2xl p-4 border border-red-400/30">
                <div className="text-red-200 font-semibold text-sm mb-1">Total Sells</div>
                <div className="text-2xl font-bold text-white mb-1">{sells.length}</div>
                <div className="text-red-300 text-xs">{Math.round(sellTokenAmount)} Tokens</div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-4 border border-blue-400/30">
                <div className="text-blue-200 font-semibold text-sm mb-1">Transfers</div>
                <div className="text-2xl font-bold text-white mb-1">{transfers.length}</div>
                <div className="text-blue-300 text-xs">Token Transfers</div>
            </div>

            <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl p-4 border border-purple-400/30">
                <div className="text-purple-200 font-semibold text-sm mb-1">Total Txs</div>
                <div className="text-2xl font-bold text-white mb-1">{allTransactions.length}</div>
                <div className="text-purple-300 text-xs">All Activity</div>
            </div>
        </div>
    );
}
