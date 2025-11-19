import { useEffect } from 'react';

export function usePersistedForm(watch, reset, key) {
  useEffect(() => {
    try {
      const savedStr = sessionStorage.getItem(key);
      if (savedStr) {
        const saved = JSON.parse(savedStr);
        if (saved) reset(saved);
      }
    } catch (err) {
      console.warn('Could not load persisted form:', err);
    }
  }, [reset, key]);

  const values = watch();
  useEffect(() => {
    try {
      sessionStorage.setItem(key, JSON.stringify(values));
    } catch (err) {
      console.warn('Could not save persisted form:', err);
    }
  }, [key, values]);
}
