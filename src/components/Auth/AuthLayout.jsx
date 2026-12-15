import { motion } from "motion/react";
import Logo from "../Header/Logo";
import ThemePicker from "../ThemePicker/ThemePicker";
import Thali from "../ui/Thali";
import "./Auth.css";

/** Frame for the signed-out pages: brand panel on one side, form on the other. */
const AuthLayout = ({ title, subtitle, switcher, children }) => (
  <div className="auth">
    <div className="auth-brand" aria-hidden="true">
      <p className="auth-tagline">Skip the queue. Order from your seat.</p>
      <motion.div
        className="auth-plate"
        initial={{ rotate: -50, scale: 0.85, opacity: 0 }}
        animate={{ rotate: 0, scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 55, damping: 14 }}
      >
        <Thali />
      </motion.div>
    </div>

    <div className="auth-side">
      <header className="auth-top">
        <Logo />
        <ThemePicker />
      </header>
      <motion.main
        className="auth-main"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <h1>{title}</h1>
        <p className="auth-subtitle">{subtitle}</p>
        {children}
        <p className="auth-switch">{switcher}</p>
      </motion.main>
    </div>
  </div>
);

export default AuthLayout;
