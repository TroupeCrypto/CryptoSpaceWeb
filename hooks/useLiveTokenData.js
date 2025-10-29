import { useState, useEffect } from "react";

/**
 * Custom hook for fetching live token data
 * This is a stub implementation that can be enhanced later
 */
export function useLiveTokenData() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    // Simulate loading state
    const timer = setTimeout(() => {
      setLoading(false);
      setIsLive(false);
      // No live data available yet - will show "Coming Soon" in the UI
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return {
    data,
    loading,
    error,
    isLive,
  };
}
