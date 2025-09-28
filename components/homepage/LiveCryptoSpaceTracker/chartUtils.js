import { timeframes } from "./timeframeConfig";

export const getHighLowLabels = (timeframe) => {
  switch (timeframe) {
    case "live":
      return { high: "30s High", low: "30s Low" };
    case "1min":
      return { high: "1H High", low: "1H Low" };
    case "1hour":
      return { high: "24H High", low: "24H Low" };
    case "1day":
      return { high: "7D High", low: "7D Low" };
    case "1week":
      return { high: "30D High", low: "30D Low" };
    case "1month":
      return { high: "6M High", low: "6M Low" };
    case "all":
      return { high: "All Time High", low: "All Time Low" };
    default:
      return { high: "High", low: "Low" };
  }
};

export const formatTime = (date, selectedTimeframe) => {
  if (selectedTimeframe === "live") {
    // Show milliseconds for live view
    return (
      date.toLocaleTimeString("en-US", {
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }) + `.${String(date.getMilliseconds()).padStart(3, "0")}`
    );
  }
  return date.toLocaleTimeString("en-US", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
};

export const formatFullDateTime = (date, selectedTimeframe) => {
  if (selectedTimeframe === "live") {
    return (
      date.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }) + `.${String(date.getMilliseconds()).padStart(3, "0")}`
    );
  } else if (selectedTimeframe === "1min" || selectedTimeframe === "1hour") {
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
  } else if (selectedTimeframe === "1day" || selectedTimeframe === "1week") {
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  } else {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }
};

export const getPriceLabels = (chartPriceRange) => {
  if (chartPriceRange.min === 0 && chartPriceRange.max === 0) return [];

  const priceRange = chartPriceRange.max - chartPriceRange.min;
  const labels = [];

  for (let i = 0; i <= 4; i++) {
    const price = chartPriceRange.max - (i / 4) * priceRange;
    const yPosition = (i / 4) * 100;
    labels.push({
      price: price,
      y: yPosition,
      formatted: price.toFixed(8),
    });
  }

  return labels;
};
