import styles from "./MapSection.module.css";

function MapSection() {
  return (
    <section className={styles.map}>
      <div className={styles.text}>
        <span className={styles.label}>Location</span>
        <h2>Visit Us</h2>

        <p className={styles.place}>Bazar Vest</p>
        <p>32 Edwin Rahrs Vej</p>
        <p>8220 Brabrand, Denmark</p>

        <p className={styles.meta}>3.7 / 5 · 45 reviews</p>

        <a
          target="_blank"
          rel="noopener noreferrer"
        >
          
        </a>
      </div>

      <div className={styles.mapWrapper}>
        <iframe
          src="https://www.google.com/maps?q=Bazar+Vest,+Edwin+Rahrs+Vej+32,+8220+Brabrand&output=embed"
          title="Bazar Vest Location"
          loading="lazy"
        ></iframe>
      </div>
    </section>
  );
}

export default MapSection;
