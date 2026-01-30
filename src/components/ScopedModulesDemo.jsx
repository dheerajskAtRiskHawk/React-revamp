/**
 * Demo: Local scoping with CSS Modules.
 * Both components use class name "btn", but each file is a separate module → unique class names → no collision.
 */
import styles from "./ScopedModulesDemo.module.css";
import altStyles from "./ScopedModulesAlt.module.css";

function NavModule() {
  return (
    <div className={styles.section}>
      <h3>Nav (CSS Module)</h3>
      <button className={styles.btn}>Nav Button</button>
    </div>
  );
}

function CardModule() {
  return (
    <div className={altStyles.section}>
      <h3>Card (different CSS Module)</h3>
      <button className={altStyles.btn}>Card Button</button>
    </div>
  );
}

export default function ScopedModulesDemo() {
  return (
    <section className={styles.section} style={{ marginTop: "1rem" }}>
      <h2 style={{ margin: "0 0 0.5rem 0", fontSize: "1rem" }}>
        3. Local scoping: CSS Modules
      </h2>
      <p style={{ margin: "0 0 0.75rem 0", fontSize: "0.85rem", color: "#555" }}>
        Both use class <code>.btn</code> in their own <code>.module.css</code>. Bundler renames them to unique names → no collision.
      </p>
      <NavModule />
      <CardModule />
    </section>
  );
}
