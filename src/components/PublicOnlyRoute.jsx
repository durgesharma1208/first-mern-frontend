import { Navigate } from "react-router-dom";

import useAuth from "../hooks/useAuth";
import Spinner from "./Spinner";

export default function PublicOnlyRoute({ children }) {
  const { user, isAuthLoading } = useAuth();

  if (isAuthLoading) {
    return <Spinner message="Loading your session..." />;
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
