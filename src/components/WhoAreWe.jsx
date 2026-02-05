import styles from "./WhoAreWe.module.css";

function WhoAreWe() {
  return (
    <section className={styles.who}>
      <div className={styles.left}>
        <span className={styles.label}>Our Story</span>
        <h2>Who We Are</h2>
      </div>

      <div className={styles.right}>
        <p>
          We craft food with precision, tradition, and character — flavors
          designed to be remembered, not rushed.
        </p>

        <button className={styles.readMore}>
          Read more
        </button>
      </div>
    </section>
  );
}

export default WhoAreWe;
