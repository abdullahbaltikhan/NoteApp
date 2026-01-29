import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState(null);
  const [authLoaded, setAuthLoaded] = useState(false); 

  // Check token and role on load

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("userRole");

    if (token) {
      setIsAuthenticated(true);
      setRole(userRole);
    }

    setAuthLoaded(true); // ✅ mark as loaded after checking

  }, []);


  return (
    <AuthContext.Provider value={{ isAuthenticated, setIsAuthenticated, role, setRole, authLoaded }}>
      {children}
    </AuthContext.Provider>
  );
  
};
