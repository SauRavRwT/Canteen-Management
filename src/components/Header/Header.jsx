import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { FaShoppingBag, FaSignOutAlt } from "react-icons/fa";
import ThemePicker from "../ThemePicker/ThemePicker";
import Popover from "../ui/Popover";
import { Skeleton } from "../Skeleton/Skeleton";
import { pluralize } from "../../utils/format";
import Logo from "./Logo";
import { navItems } from "./navItems";
import "./Header.css";

const Header = ({
  currentUser,
  isAdmin,
  cartCount = 0,
  onCartClick,
  onLogout,
  loading = false,
}) => (
  <header className="header">
    <div className="container header-row">
      <Logo />

      <nav className="header-nav" aria-label="Main">
        {navItems(isAdmin).map(({ to, label }) => (
          <NavLink key={to} to={to} end={to === "/"} className="header-link">
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    className="header-link-pill"
                    layoutId="nav-pill"
                    transition={{ type: "spring", stiffness: 480, damping: 38 }}
                  />
                )}
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="header-actions">
        <ThemePicker />
        {loading ? (
          <>
            <Skeleton className="header-skeleton" />
            <Skeleton className="header-skeleton header-cart" />
          </>
        ) : (
          <>
            <Popover
              label="Account"
              triggerClass="avatar"
              trigger={(currentUser?.displayName ||
                currentUser?.email ||
                "?")[0].toUpperCase()}
            >
              <p className="account-email">
                <span>Signed in as</span>
                {currentUser?.email}
              </p>
              <button
                type="button"
                className="btn btn-quiet btn-block"
                onClick={onLogout}
              >
                <FaSignOutAlt aria-hidden="true" /> Log out
              </button>
            </Popover>
            <button
              type="button"
              className="btn btn-primary header-cart"
              onClick={onCartClick}
              aria-label={`Open cart, ${pluralize(cartCount, "item")}`}
            >
              <FaShoppingBag aria-hidden="true" /> Cart
              <AnimatePresence mode="popLayout" initial={false}>
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    className="cart-count"
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 600, damping: 22 }}
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </>
        )}
      </div>
    </div>
  </header>
);

export default Header;
