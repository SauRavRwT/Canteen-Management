import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import {
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "../../firebase";
import { useAuth } from "../../AuthContext";
import { authErrorMessage, isValidEmail } from "../../utils/auth";
import AuthLayout from "./AuthLayout";
import PasswordField from "./PasswordField";

const Login = () => {
  const { state } = useLocation();
  const { currentUser } = useAuth();
  const [email, setEmail] = useState(state?.email || "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState(state?.message || "");
  const [loading, setLoading] = useState(false);

  // Covers both a fresh sign-in and opening /login with a live session.
  if (currentUser?.emailVerified) {
    return <Navigate to={state?.from?.pathname || "/"} replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    const address = email.trim();
    setMessage("");
    if (!isValidEmail(address)) {
      setError("Enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Enter your password.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const { user } = await signInWithEmailAndPassword(
        auth,
        address,
        password,
      );
      if (!user.emailVerified) {
        try {
          await sendEmailVerification(user);
          setMessage(
            `This email isn’t verified yet. We sent a new verification link to ${address}.`,
          );
        } catch (err) {
          console.error("Error sending verification email:", err);
          setError(
            "This email isn’t verified yet. Open the link we already sent you, or wait a few minutes and log in again to get a new one.",
          );
        } finally {
          await signOut(auth);
        }
      }
    } catch (err) {
      console.error("Error signing in:", err);
      setError(
        authErrorMessage(err, "We couldn’t log you in. Please try again."),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to see what’s cooking today."
      switcher={
        <>
          New here? <Link to="/signup">Create an account</Link>
        </>
      }
    >
      {message && (
        <p className="notice notice-success" role="status">
          {message}
        </p>
      )}
      {error && (
        <p className="notice notice-danger" role="alert">
          {error}
        </p>
      )}

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            className="input"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </div>
        <PasswordField
          id="login-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
        />
        <Link to="/forgot-password" state={{ email }} className="auth-forgot">
          Forgot password?
        </Link>
        <button
          type="submit"
          className="btn btn-primary btn-block"
          disabled={loading}
        >
          {loading ? "Logging in…" : "Log in"}
        </button>
      </form>
    </AuthLayout>
  );
};

export default Login;
