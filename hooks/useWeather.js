import { useState, useEffect, useCallback } from "react";
import { fetchWeather } from "../api/weatherApi";

// Custom hook: fetches weather whenever latitude/longitude change.
function useWeather(latitude, longitude) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);
        setError("");
        const result = await fetchWeather(latitude, longitude, controller.signal);
        setData(result);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();

    // Cleanup: cancel the old request if the city changes or the page closes.
    return () => controller.abort();
  }, [latitude, longitude, refreshKey]);

  // Lets a "Refresh" button re-run the effect without changing the city.
  const refresh = useCallback(() => setRefreshKey((k) => k + 1), []);

  return { data, loading, error, refresh };
}

export default useWeather;
