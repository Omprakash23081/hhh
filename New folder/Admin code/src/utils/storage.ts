
/* eslint-disable */
/**
 * Set an item in session storage
 * @param key - The key under which to store the item
 * @param value - The value to store. It will be stringified.
 */
export const setSessionStorageItem = <T>(key: string, value: T): void => {
    try {
      const stringValue = JSON.stringify(value);
      sessionStorage.setItem(key, stringValue);
    } catch (error) {
      console.error(`Error setting item in session storage: ${error}`);
    }
  };
  
  /**
   * Get an item from session storage
   * @param key - The key of the item to retrieve
   * @returns The parsed value from session storage. Returns null if not found or on error.
   */
  export const getSessionStorageItem = <T>(key: string): T | null => {
    try {
      const stringValue = sessionStorage.getItem(key);
      if(stringValue){
        //@ts-ignore
        return stringValue 
      }else{
        return null
      }
      
   //   return stringValue ? JSON.parse(stringValue) : null;
    } catch (error) {
      console.error(`Error getting item from session storage: ${error}`);
      return null;
    }
  };
  
  /**
   * Remove an item from session storage
   * @param key - The key of the item to remove
   */
  export const removeSessionStorageItem = (key: string): void => {
    try {
      sessionStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing item from session storage: ${error}`);
    }
  };
  
  /**
   * Clear all items from session storage
   */
  export const clearSessionStorage = (): void => {
    try {
      sessionStorage.clear();
    } catch (error) {
      console.error(`Error clearing session storage: ${error}`);
    }
  };
  
  // Additional reusable methods
  
  /**
   * Check if an object is empty
   * @param obj - The object to check
   * @returns True if the object is empty, false otherwise
   */
  export const isEmptyObject = (obj: object): boolean => {
    return Object.keys(obj).length === 0 && obj.constructor === Object;
  };
  
  /**
   * Debounce a function
   * @param func - The function to debounce
   * @param wait - The number of milliseconds to wait before calling the function
   * @returns A debounced version of the input function
   */
  export const debounce = <T extends (...args: any[]) => void>(func: T, wait: number): T => {
    let timeout: NodeJS.Timeout;
    return ((...args: any[]) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    }) as T;
  };
  
  export const toTitleCase = (text: string): string => {
    if (!text) return '';
    return text
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };
  export const customTruncate = (str: string, length: number): string => {
    if (!str || length <= 0) return '';
    return str.length > length ? str.slice(0, length - 3) + '...' : str;
  };
  
  export const extractTextFromHTML = (html: string): string => {
    const tempElement = document.createElement('div');
    tempElement.innerHTML = html;
    //@ts-ignore
    return tempElement.innerText || tempElement.textContent;
};

export const safeSetInnerHTML = (html: string): { __html: string } => {
  return { __html: html };
};

export const readFileAsBase64 = (file:any) => {
  return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        //@ts-ignore
          const base64String = reader.result.split(',')[1]; // Get Base64 part
          resolve(base64String);
      };
      reader.onerror = (error) => {
          reject(error);
      };
      reader.readAsDataURL(file); // Read as data URL
  });
};
