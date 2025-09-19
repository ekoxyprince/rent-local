import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

export default ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to={"/admin-login"} />;
  }
  return children;
};
