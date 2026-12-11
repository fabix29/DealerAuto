import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./AuthForm.module.css";

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  // The page the user tried to open before the redirect
  const destination = location.state?.from?.pathname || "/";

  if (user) return <Navigate to={destination} replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError("Fill in the email and the password.");
      return;
    }
    setSending(true);
    try {
      await login(email, password);
      navigate(destination, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <section className={`panel ${styles.wrap}`}>
      <h2>Log in</h2>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            data-testid="login-email"
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            data-testid="login-password"
          />
        </label>
        {error && (
          <p className="error" data-testid="login-error">
            {error}
          </p>
        )}
        <button
          type="submit"
          className="btn"
          disabled={sending}
          data-testid="login-submit"
        >
          {sending ? "Checking..." : "Log in"}
        </button>
      </form>
      <p className={styles.alt}>
        No account? <Link to="/register">Create one</Link>
      </p>
      <p className={styles.demo}>Demo account: ana@dealerauto.local / parola123</p>
    </section>
  );
}