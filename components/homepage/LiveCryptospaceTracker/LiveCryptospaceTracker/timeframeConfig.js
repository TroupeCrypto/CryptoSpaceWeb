export const timeframes = {
  live: {
    label: "LIVE",
    interval: 15000, // 15 second updates
    duration: 30 * 15000, // 7.5 minutes of data (30 points * 15 seconds)
    points: 30, // 30 data points (1 per 15 seconds)
    timeLabels: ["-7.5min", "-5.6min", "-3.8min", "-1.9min", "Now"],
  },
  "1min": {
    label: "1M",
    interval: 5000, // 5 second updates for smooth 1-minute chart
    duration: 60 * 1000, // Last 60 seconds only
    points: 12, // 60 seconds ÷ 5 seconds = 12 points
    timeLabels: ["-45s", "-30s", "-15s", "Now"], // 4 intervals of 15 seconds each
  },
  "1hour": {
    label: "1H",
    interval: 60000, // 1 minute updates
    duration: 60 * 60 * 1000, // Last 60 minutes (1 hour)
    points: 60, // 60 minutes ÷ 1 minute = 60 points
    timeLabels: ["-45min", "-30min", "-15min", "Now"], // 4 intervals of 15 minutes each
  },
  "1day": {
    label: "1D",
    interval: 600000, // 10 minute updates
    duration: 24 * 60 * 60 * 1000, // Last 24 hours (1 day)
    points: 144, // 24 hours ÷ 10 minutes = 144 points
    timeLabels: ["-6d", "-5d", "-4d", "-3d", "-2d", "-1d", "Now"], // 7 single day intervals
  },
  "1week": {
    label: "1W",
    interval: 3600000, // 1 hour updates
    duration: 7 * 24 * 60 * 60 * 1000, // Last 7 days
    points: 168, // 7 days × 24 hours = 168 points
    timeLabels: ["-29d", "-25d", "-20d", "-15d", "-10d", "-5d", "Now"], // 30 single day intervals (showing major marks)
  },
  "1month": {
    label: "1M",
    interval: 24 * 60 * 60 * 1000, // 1 day updates
    duration: 30 * 24 * 60 * 60 * 1000, // Last 30 days
    points: 30, // 30 days ÷ 1 day = 30 points
    timeLabels: ["-6mo", "-4mo", "-3mo", "-1mo", "Now"],
  },
  all: {
    label: "ALL",
    interval: 24 * 60 * 60 * 1000, // 1 day updates
    duration: 365 * 24 * 60 * 60 * 1000, // Last 365 days (1 year)
    points: 365, // 1 year ÷ 1 day = 365 points
    timeLabels: ["-1y", "-9mo", "-6mo", "-3mo", "Now"],
  },
};