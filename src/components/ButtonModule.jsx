/**
 * CSS Modules: class names are scoped (e.g. .ButtonModule_btn__xyz).
 * No collisions with other components that use "btn".
 */
import styles from "./ButtonModule.module.css";

export default function ButtonModule({ children }) {
  return <button className={styles.btn}>{children}</button>;
}
