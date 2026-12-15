import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./AuthContext";
import Header from "./components/Header/Header";
import TabBar from "./components/Header/TabBar";
import { RouteSkeleton } from "./components/Skeleton/Skeleton";
import { readAdminHint } from "./hooks/useAdmin";

const ProtectedRoute = ({ children }) => {
  const { currentUser, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    // Same shell as AuthenticatedLayout, so when the session resolves only the
    // placeholders change, not the layout.
    const isAdmin = readAdminHint();
    return (
      <div className="app-shell">
        <Header loading isAdmin={isAdmin} />
        <RouteSkeleton pathname={location.pathname} />
        <TabBar isAdmin={isAdmin} />
      </div>
    );
  }

  if (!currentUser?.emailVerified) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
};

export default ProtectedRoute;
