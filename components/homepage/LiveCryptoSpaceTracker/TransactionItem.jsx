import {
    formatUSD,
    formatTokenAmount,
    getTransactionEmoji,
    getTransactionColor,
} from "./transactionUtils";

export function TransactionItem({ tx, isCompact = false }) {
    if (!tx) return null;

    if (isCompact) {
        return (
            <div className="bg-gray-800/30 rounded-xl p-3 border border-gray-600/10">
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                        <span className="text-sm">
                            {getTransactionEmoji(tx.transaction_type)}
                        </span>
                        <span
                            className={`font-bold text-xs ${getTransactionColor(tx.transaction_type)}`}
                        >
                            {tx.transaction_type.toUpperCase()}
                        </span>
                        {tx.dex_platform && (
                            <span className="text-xs bg-purple-600 text-white px-2 py-1 rounded">
                                {tx.dex_platform}
                            </span>
                        )}
                    </div>
                    <div className="text-right">
                        <div className="text-white font-mono text-xs font-bold">
                            {formatTokenAmount(tx.token_amount)} TROUPE
                        </div>
                        {tx.usd_value && (
                            <div className="text-green-400 text-xs">
                                {formatUSD(tx.usd_value)}
                            </div>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                        <div className="text-gray-400 mb-1">From:</div>
                        <div className="text-cyan-300 font-mono break-all">
                            {tx.from_address}
                        </div>
                    </div>
                    <div>
                        <div className="text-gray-400 mb-1">To:</div>
                        <div className="text-cyan-300 font-mono break-all">
                            {tx.to_address}
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-2 text-xs">
                    <div className="text-gray-400">
                        {new Date(tx.timestamp_created).toLocaleTimeString()}
                    </div>
                    <a
                        href={`https://basescan.org/tx/${tx.tx_hash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-cyan-600 hover:bg-cyan-500 text-white px-2 py-1 rounded text-xs font-semibold transition-all duration-200"
                    >
                        View on BaseScan
                    </a>
                </div>
            </div>
        )
    }

    return (
        <div className="bg-gray-800/30 rounded-xl p-4 border border-gray-600/20">
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                    <span className="text-lg">
                        {getTransactionEmoji(tx.transaction_type)}
                    </span>
                    <span
                        className={`font-bold text-sm ${getTransactionColor(tx.transaction_type)}`}
                    >
                        {tx.transaction_type.toUpperCase()}
                    </span>
                    {tx.dex_platform && (
                        <span className="text-xs bg-purple-600 text-white px-2 py-1 rounded">
                            {tx.dex_platform}
                        </span>
                    )}
                </div>
                <div className="text-right">
                    <div className="text-white font-mono text-sm font-bold">
                        {formatTokenAmount(tx.token_amount)} TROUPE
                    </div>
                    {tx.usd_value && (
                        <div className="text-green-400 text-xs">
                            {formatUSD(tx.usd_value)}
                        </div>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                    <div className="text-gray-400 mb-1">From:</div>
                    <div className="text-cyan-300 font-mono break-all">
                        {tx.from_address}
                    </div>
                </div>
                <div>
                    <div className="text-gray-400 mb-1">To:</div>
                    <div className="text-cyan-300 font-mono break-all">
                        {tx.to_address}
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-between mt-3 text-xs">
                <div className="text-gray-400">
                    {new Date(tx.timestamp_created).toLocaleString()}
                </div>
                <a
                    href={`https://basescan.org/tx/${tx.tx_hash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-cyan-600 hover:bg-cyan-500 text-white px-3 py-1 rounded-lg font-semibold transition-all duration-200"
                >
                    View on BaseScan
                </a>
            </div>
        </div>
    );
}
