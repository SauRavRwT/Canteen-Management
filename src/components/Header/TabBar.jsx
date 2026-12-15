import { NavLink } from "react-router-dom";
import { motion } from "motion/react";
import { navItems } from "./navItems";

/** Bottom navigation, phones only. */
const TabBar = ({ isAdmin }) => (
  <nav className="tabbar" aria-label="Main">
    {navItems(isAdmin).map(({ to, label, icon: Icon }) => (
      <NavLink key={to} to={to} end={to === "/"} className="tabbar-link">
        {({ isActive }) => (
          <>
            {isActive && (
              <motion.span
                className="tabbar-marker"
                layoutId="tab-marker"
                transition={{ type: "spring", stiffness: 480, damping: 38 }}
              />
            )}
            <Icon aria-hidden="true" />
            {label}
          </>
        )}
      </NavLink>
    ))}
  </nav>
);

export default TabBar;
