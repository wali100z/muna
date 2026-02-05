// src/pages/Profile.jsx
import { useEffect, useState } from "react";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  if (!user) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <h2>Please log in to view your profile.</h2>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "700px", margin: "30px auto", padding: "20px" }}>
      <h2>Welcome, {user.displayName || user.email}!</h2>

      <section style={{ marginTop: "30px" }}>
        <h3>Your Favorites</h3>
        <p>These are your favorite dishes. Try adding some from the menu!</p>
        <ul>
          <li>🍕 Pizza</li>
          <li>🍝 Pasta</li>
          <li>🥗 Salad</li>
        </ul>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h3>Past Orders</h3>
        <p>You haven’t placed any orders yet. Start exploring our menu!</p>
      </section>
    </div>
  );
}
