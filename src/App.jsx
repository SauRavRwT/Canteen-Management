import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { MotionConfig } from "motion/react";
import "./App.css";
import { AuthProvider } from "./AuthContext";
import { ThemeProvider } from "./ThemeContext";
import { ToastProvider } from "./ToastContext";
import ProtectedRoute from "./ProtectedRoute";
import Home from "./components/Home/Home";
import Orders from "./components/Orders/Orders";
import Login from "./components/Auth/Login";
import SignUp from "./components/Auth/SignUp";
import ForgotPassword from "./components/Auth/ForgotPassword";
import NotFound from "./components/NotFound/NotFound";
import AuthenticatedLayout from "./components/Layout/AuthenticatedLayout";
import SmoothScroll from "./components/ui/SmoothScroll";
import { About, AdminPanel } from "./lazyPages";

// Keeps the trailing slash, so going home leads to /Canteen-Management/ (which
// can be refreshed) and not /Canteen-Management (which the server may not know).
const base = import.meta.env.BASE_URL;
const { pathname } = window.location;
const basename =
  [base, base.replace(/\/+$/, "")].find(
    (path) => path && pathname.startsWith(path),
  ) ?? "/";

const App = () => (
  <Router basename={basename}>
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ToastProvider>
          <SmoothScroll />
          <AuthProvider>
            <Routes>
              <Route
                element={
                  <ProtectedRoute>
                    <AuthenticatedLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/" element={<Home />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/about" element={<About />} />
                <Route path="/admin" element={<AdminPanel />} />
              </Route>
              <Route path="/signup" element={<SignUp />} />
              <Route path="/login" element={<Login />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </MotionConfig>
  </Router>
);

export default App;
