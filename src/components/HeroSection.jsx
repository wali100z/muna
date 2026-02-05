import styles from "./HeroSection.module.css";

function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={styles.text}>
        <h2>Made by Somalis.</h2>
        <h2>Enjoyed by Everyone.</h2>
        <button className={styles.button}>View Menu</button>
      </div>
    </section>
  );
}

export default HeroSection;
