import { Suspense, useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { motion } from "motion/react";
import { auth } from "../../firebase";
import { useAuth } from "../../AuthContext";
import { StoreProvider, useStore } from "../../StoreContext";
import { useToast } from "../../ToastContext";
import useAdmin, { clearAdminHint } from "../../hooks/useAdmin";
import { loadAbout, loadAdminPanel, preloadWhenIdle } from "../../lazyPages";
import CartBar from "../Cart/CartBar";
import CartSheet from "../Cart/CartSheet";
import Footer from "../Footer/Footer";
import Header from "../Header/Header";
import TabBar from "../Header/TabBar";
import { RouteSkeleton } from "../Skeleton/Skeleton";

const Shell = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const { pathname } = useLocation();
  const { currentUser } = useAuth();
  const { showAdminLink } = useAdmin();
  const { cart, setCartOpen } = useStore();

  // Warm up lazy page chunks once the current page is idle, so navigating to
  // them rarely has to show a fallback at all.
  useEffect(
    () =>
      preloadWhenIdle(
        ...(showAdminLink ? [loadAbout, loadAdminPanel] : [loadAbout]),
      ),
    [showAdminLink],
  );

  const handleLogout = async () => {
    try {
      await signOut(auth);
      clearAdminHint();
      navigate("/login");
    } catch (error) {
      console.error("Error logging out:", error);
      toast("Couldn't log out. Please try again.", "danger");
    }
  };

  return (
    <div className="app-shell">
      <Header
        currentUser={currentUser}
        isAdmin={showAdminLink}
        cartCount={cart.count}
        onCartClick={() => setCartOpen(true)}
        onLogout={handleLogout}
      />
      <Suspense fallback={<RouteSkeleton pathname={pathname} />}>
        <motion.main
          key={pathname}
          className="app-main"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
        >
          <Outlet />
        </motion.main>
      </Suspense>
      <Footer />
      {(pathname === "/" || pathname === "/orders") && <CartBar />}
      <TabBar isAdmin={showAdminLink} />
      <CartSheet />
    </div>
  );
};

const AuthenticatedLayout = () => (
  <StoreProvider>
    <Shell />
  </StoreProvider>
);

export default AuthenticatedLayout;
