import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  return (
    <AppContext.Provider value={{ isSubscribed, setIsSubscribed }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);