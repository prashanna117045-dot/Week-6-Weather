import { useState, useEffect } from "react";

// Works like useState, but the value is saved in the browser's Local Storage.
function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : defaultValue;
    } catch {
      return defaultValue; // storage blocked or corrupted value
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore: storage may be full or disabled
    }
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
