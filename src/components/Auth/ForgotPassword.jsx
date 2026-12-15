import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../../firebase";
import { authErrorMessage, isValidEmail } from "../../utils/auth";
import AuthLayout from "./AuthLayout";

const RESEND_COOLDOWN_SECONDS = 30;

// After resetting on Firebase's hosted page, "Continue" brings the user back here.
const continueUrl = () =>
  `${window.location.origin}${import.meta.env.BASE_URL}login`;

const sendResetLink = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email, { url: continueUrl() });
  } catch (error) {
    // The current domain isn't in Firebase's authorized domains list: still send
    // the email, just without the "Continue" button back to the app.
    if (
      error.code === "auth/unauthorized-continue-uri" ||
      error.code === "auth/invalid-continue-uri"
    ) {
      await sendPasswordResetEmail(auth, email);
      return;
    }
    throw error;
  }
};

const ForgotPassword = () => {
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || "");
  const [sentTo, setSentTo] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const timer = window.setTimeout(
      () => setCooldown((seconds) => seconds - 1),
      1000,
    );
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  const requestReset = async (targetEmail) => {
    const normalizedEmail = targetEmail.trim();
    if (!isValidEmail(normalizedEmail)) {
      setError("Enter a valid email address.");
      return;
    }

    try {
      setError("");
      setLoading(true);
      await sendResetLink(normalizedEmail);
      setSentTo(normalizedEmail);
      setCooldown(RESEND_COOLDOWN_SECONDS);
    } catch (err) {
      // Don't reveal whether an account exists for this address.
      if (err.code === "auth/user-not-found") {
        setSentTo(normalizedEmail);
        setCooldown(RESEND_COOLDOWN_SECONDS);
      } else {
        setError(
          authErrorMessage(
            err,
            "We couldn’t send the reset email. Please try again.",
          ),
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    requestReset(email);
  };

  const switcher = (
    <>
      Remembered it?{" "}
      <Link to="/login" state={{ email: sentTo || email }}>
        Log in
      </Link>
    </>
  );

  const errorNotice = error && (
    <p className="notice notice-danger" role="alert">
      {error}
    </p>
  );

  if (sentTo) {
    return (
      <AuthLayout
        title="Check your email"
        subtitle={
          <>
            If an account exists for <strong>{sentTo}</strong>, we’ve sent a
            link to reset your password. It works for about an hour. If you
            can’t find it, look in spam.
          </>
        }
        switcher={switcher}
      >
        {errorNotice}
        <div className="auth-form">
          <button
            type="button"
            className="btn btn-primary btn-block"
            onClick={() => requestReset(sentTo)}
            disabled={loading || cooldown > 0}
          >
            {loading
              ? "Sending…"
              : cooldown > 0
                ? `Resend email in ${cooldown}s`
                : "Resend email"}
          </button>
          <button
            type="button"
            className="btn btn-quiet btn-block"
            onClick={() => {
              setSentTo("");
              setError("");
            }}
          >
            Use a different email
          </button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="Enter your account email and we’ll send you a reset link."
      switcher={switcher}
    >
      {errorNotice}
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="reset-email">Email</label>
          <input
            id="reset-email"
            className="input"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            required
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary btn-block"
          disabled={loading}
        >
          {loading ? "Sending link…" : "Send reset link"}
        </button>
      </form>
    </AuthLayout>
  );
};

export default ForgotPassword;
