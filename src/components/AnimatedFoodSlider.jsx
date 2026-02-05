import styles from "./AnimatedFoodSlider.module.css";

function AnimatedFoodSlider() {
  return (
    <section className={styles.animatedFood}>
      <div className={styles.slider}>
  <img src="src/assets/20Ramadan1-hvcf-mediumSquareAt3X.jpg" alt="Food 1" />
  <img src="src/assets/Dec_67_2-900x643.png" alt="Food 2" />
  <img src="src/assets/Italian-Spaghetti-13.jpg" alt="Food 3" />

  <img src="src/assets/OIP.webp" alt="Food 1 duplicate" />
  <img src="src/assets/R.jpeg" alt="Food 2 duplicate" />
  <img src="src/assets/R (1).jpeg" alt="Food 3 duplicate" />
</div>

    </section>
  );
}

export default AnimatedFoodSlider; // ✅ default export
