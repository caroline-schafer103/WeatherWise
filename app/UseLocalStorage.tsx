import { useState, useEffect } from 'react';


const UseLocalStorage = (key: string, initialValue: boolean | null)  => {

    const [storedValue, setStoredValue] = useState(() => {
        try {
          // Get from local storage by key
          const item = window.localStorage.getItem(key);
          // Parse stored json or if none return initialValue
          return item ? JSON.parse(item) : initialValue;
        } catch (error) {
          // If error also return initialValue
          console.log(error);
          return initialValue;
        }
      });

      const setValue = (value: boolean) => {
        try {
          // Save state
          setStoredValue(value);
          // Save to local storage
          window.localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
          // A more advanced implementation would handle the error case
          console.log(error);
        }
      };
    
      return [storedValue, setValue];

}

export default UseLocalStorage;