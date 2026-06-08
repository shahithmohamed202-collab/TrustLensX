import { Navigate } from "react-router-dom";
import { getCurrentAccount } from "../data/authData";

export default function ProtectedRoute({ children }) {
  const currentAccount = getCurrentAccount();
  return currentAccount ? children : <Navigate to="/login" replace />;
}
