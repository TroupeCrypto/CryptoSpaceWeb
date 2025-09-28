// Transaction formatting utilities
export const formatAddress = (address) => {
    if (!address) return "";
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

export const formatUSD = (amount) => {
    if (!amount) return "$0.00";
    return `$${Number(amount).toFixed(2)}`;
};

export const formatTokenAmount = (amount) => {
    if (!amount) return "0";
    return Number(amount).toLocaleString(undefined, { maximumFractionDigits: 6 });
};

export const getTransactionColor = (type) => {
    switch (type) {
        case "buy":
            return "text-green-400";
        case "sell":
            return "text-red-400";
        case "transfer":
            return "text-blue-400";
        case "burn":
            return "text-orange-400";
        default:
            return "text-gray-400";
    }
};

export const getTransactionEmoji = (type) => {
    switch (type) {
        case "buy":
            return "🟢";
        case "sell":
            return "🔴";
        case "transfer":
            return "🔄";
        case "burn":
            return "🔥";
        default:
            return "⚪";
    }
};
