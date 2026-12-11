import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./AuthForm.module.css";

const PASSWORD_MIN = 8;

export default function RegisterPage() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  if (user) return <Navigate to="/" replace />;

  function validate() {
    if (!name.trim()) return "The name is required.";
    if (!email.includes("@")) return "Invalid email.";
    if (password.length < PASSWORD_MIN) {
      return `The password must have at least ${PASSWORD_MIN} characters.`;
    }
    if (password !== confirm) return "The passwords do not match.";
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const message = validate();
    if (message) {
      setError(message);
      return;
    }
    setSending(true);
    try {
      await register(name.trim(), email, password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <section className={`panel ${styles.wrap}`}>
      <h2>New account</h2>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <label>
          Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
          />
        </label>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
          />
        </label>
        <label>
          Confirm the password
          <input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            autoComplete="new-password"
          />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" className="btn" disabled={sending}>
          {sending ? "Creating..." : "Create account"}
        </button>
      </form>
      <p className={styles.alt}>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </section>
  );
}