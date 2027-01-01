import styles from "./Laptop3D.module.css";

export const Laptop3D = ({ screenText }) => {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.camera}>
        <div className={styles.laptop}>
          <div className={`${styles.panel} ${styles.screen}`}>
            <div className={styles.back} />
            <div className={styles.front} />
            <div className={styles.bezel} />
            <div className={styles.display}>
              <span className={`glitch ${styles.text}`}>
                {[...screenText].map((character, index) => (
                  <span key={index}>{character}</span>
                ))}
              </span>
            </div>
          </div>

          <div className={`${styles.panel} ${styles.keyboard}`}>
            <div className={styles.back} />
            <div className={styles.front} />
            <div className={styles.keys} />
            <div className={styles.trackpad} />
          </div>
        </div>
      </div>
    </div>
  );
};
