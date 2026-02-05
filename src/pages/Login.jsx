// src/pages/Login.jsx
import { useState } from "react";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";
import { auth } from "../firebase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setSuccess("");

    try {
      // Keep user logged in permanently
      await setPersistence(auth, browserLocalPersistence);

      await signInWithEmailAndPassword(auth, email, password);

      setSuccess("Logged in successfully! Redirecting...");
      setEmail("");
      setPassword("");

      // Redirect after 1 second
      setTimeout(() => {
        window.location.href = "/profile";
      }, 1000);
    } catch (err) {
      if (err.code === "auth/wrong-password" || err.code === "auth/user-not-found") {
        setError("Email or password is incorrect.");
      } else {
        setError(err.message);
      }
    }
  };

  const handleForgotPassword = async () => {
    setMessage("");
    if (!email) {
      setMessage("Enter your email to reset your password.");
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
      setMessage("Password reset email sent! Check your inbox.");
    } catch (err) {
      setMessage("Failed to send reset email. Check your email.");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {message && <p style={{ color: "blue" }}>{message}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit">Login</button>

      <p>
        <button
          type="button"
          onClick={handleForgotPassword}
          style={{ background: "none", border: "none", color: "blue", cursor: "pointer" }}
        >
          Forgot Password?
        </button>
      </p>
    </form>
  );
}
