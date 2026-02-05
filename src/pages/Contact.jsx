import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import styles from "./Contact.module.css";
// TODO: Create Firebase config file
// import { auth, db } from "../firebase/config";

// Placeholder - replace with actual Firebase imports
const auth = null;
const db = null;

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [currentUser, setCurrentUser] = useState(null);

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);

      // Update display name
      await updateProfile(userCred.user, { displayName: name });

      // Send verification email
      await sendEmailVerification(userCred.user);

      // Save name + message in Firestore
      await setDoc(doc(db, "users", userCred.user.uid), {
        name,
        email,
        message,
        createdAt: new Date(),
      });

      setStatus(
        "✅ Verification email sent! Check your inbox. You can also resend it below."
      );
      setCurrentUser(userCred.user);

      // Clear form
      setName("");
      setEmail("");
      setPassword("");
      setMessage("");
    } catch (error) {
      console.error(error);
      setStatus("❌ Error: " + error.message);
    }
  };

  const handleResend = async () => {
    if (!currentUser) return;
    try {
      await sendEmailVerification(currentUser);
      setStatus("✅ Verification email resent!");
    } catch (error) {
      setStatus("❌ Error: " + error.message);
    }
  };

  return (
    <div className={styles.contact}>
      <h2>Signup & Contact</h2>
      <form onSubmit={handleSignup}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Your Email"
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
        <textarea
          placeholder="Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit">Signup & Send</button>
      </form>

      {status && <p>{status}</p>}

      {currentUser && (
        <button onClick={handleResend}>Resend Verification Email</button>
      )}
    </div>
  );
}
