/**
 * Approach 2: CSS Modules — class names are scoped.
 * ButtonModule.jsx + ButtonModule.module.css
 */
import styles from "./CssModulesDemo.module.css";
import ButtonModule from "./ButtonModule";

export default function CssModulesDemo() {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>2. CSS Modules</h2>
      <p className={styles.note}>ButtonModule.jsx + ButtonModule.module.css — class names are scoped.</p>
      <ButtonModule>CSS Modules button</ButtonModule>
    </section>
  );
}
