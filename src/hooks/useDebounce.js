import { useState, useEffect } from 'react';

/**
 * Debounces a value by the given delay.
 * @param {*} value
 * @param {number} delay ms
 * @returns {*}
 */
export function useDebounce(value, delay = 300) {
  const [dv, setDv] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDv(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return dv;
}
