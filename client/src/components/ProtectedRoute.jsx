// ProtectedRoute.js
import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const ProtectedRoute = ({ children, requiredRole }) => {

  const { isAuthenticated,  role, authLoaded  } = useContext(AuthContext);


   // Wait until auth state is loaded
   if (!authLoaded) return null; // or show loading spinner

  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;    
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;
