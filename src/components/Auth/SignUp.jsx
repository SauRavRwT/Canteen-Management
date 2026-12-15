import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signOut,
} from "firebase/auth";
import { auth } from "../../firebase";
import { useAuth } from "../../AuthContext";
import { authErrorMessage, isValidEmail } from "../../utils/auth";
import AuthLayout from "./AuthLayout";
import PasswordField from "./PasswordField";

const SignUp = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (currentUser?.emailVerified) return <Navigate to="/" replace />;

  const handleSubmit = async (event) => {
    event.preventDefault();
    const address = email.trim();
    if (!isValidEmail(address)) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Choose a password with at least 6 characters.");
      return;
    }
    let accountCreated = false;
    setError("");
    setLoading(true);
    try {
      const { user } = await createUserWithEmailAndPassword(
        auth,
        address,
        password,
      );
      accountCreated = true;
      await sendEmailVerification(user);
      await signOut(auth);
      navigate("/login", {
        state: {
          email: address,
          message: `We sent a verification link to ${address}. Open it, then log in.`,
        },
      });
    } catch (err) {
      console.error("Error creating account:", err);
      setError(
        accountCreated
          ? "Your account was created, but we couldn’t send the verification email. Log in to get a new one."
          : authErrorMessage(
              err,
              "We couldn’t create your account. Please try again.",
            ),
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="You’ll need to confirm your email before your first order."
      switcher={
        <>
          Already have an account? <Link to="/login">Log in</Link>
        </>
      }
    >
      {error && (
        <p className="notice notice-danger" role="alert">
          {error}
        </p>
      )}

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="signup-email">Email</label>
          <input
            id="signup-email"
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
          id="signup-password"
          hint="At least 6 characters."
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="new-password"
        />
        <button
          type="submit"
          className="btn btn-primary btn-block"
          disabled={loading}
        >
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>
    </AuthLayout>
  );
};

export default SignUp;
