import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <h3>Your Restaurant</h3>
          <p>
            Crafted with care, tradition, and restraint.
            <br />
            Food meant to be remembered.
          </p>
        </div>

        <div className={styles.links}>
          <a href="#">Menu</a>
          <a href="#">Our Story</a>
          <a href="#">Location</a>
          <a href="#">Contact</a>
        </div>

        <div className={styles.contact}>
          <p>32 Edwin Rahrs Vej</p>
          <p>8220 Brabrand, Denmark</p>
          <p>+45 86 25 42 11</p>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} Your Restaurant</span>
        <span>All rights reserved</span>
      </div>
    </footer>
  );
}

export default Footer;
