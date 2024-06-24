import { useState } from 'react';

export default function useLocalStorage<T>(key: string, initialValue: T) {
  const [state, setState] = useState(() => {
    try {
      // Check if window is defined (it won't be during server-side rendering or in a Node.js environment)
      if (typeof window !== 'undefined') {
        const value = window.localStorage.getItem(key);
        return value ? JSON.parse(value) : initialValue;
      } else {
        return initialValue;
      }
    } catch (error) {
      console.log(error);
      return initialValue;
    }
  });

  const setValue = (value: T) => {
    try {
      const valueToStore = value instanceof Function ? value(state) : value;
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
      setState(value);
    } catch (error) {
      console.log(error);
    }
  };

  return [state, setValue];
}
