import { createContext, useState } from "react";

// Create Context
export const MyContext = createContext();

// Provider Component
export const MyProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: "Ritika yadav",
    age: 19
  });

  const updateUser = () => {
    setUser({
      name: "Updated User",
      age: 20
    });
  };

  return (
    <MyContext.Provider value={{ user, updateUser }}>
      {children}
    </MyContext.Provider>
  );
};