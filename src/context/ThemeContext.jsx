import React, { createContext, useState } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [dark, setDark] = useState(false);

  return (
    <ThemeContext.Provider value={{ dark, setDark }}>
      <div className={dark ? "bg-gray-900 text-white min-h-screen" : "bg-gray-100 text-black min-h-screen"}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};
