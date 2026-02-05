// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { auth } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [user, setUser] = useState(null);

  // Listen for auth state changes (login/logout)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe(); // cleanup on unmount
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        {/* Brand */}
        <Link to="/" className={styles.brand}>
          Muna Restaurant
        </Link>

        {/* Navigation links */}
        <div className={styles.links}>
          <Link to="/menu">Menu</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Auth links */}
        <div className={styles.auth}>
          {!user ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup" className={styles.signup}>
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <Link to="/profile">
                {user.displayName ? user.displayName : user.email}
              </Link>
              <button type="button" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
