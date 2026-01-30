/**
 * Approach 1: Plain CSS (component-level).
 * Button.jsx + Button.css — class names are still global.
 */
import "./PlainCssDemo.css";
import Button from "./Button";

export default function PlainCssDemo() {
  return (
    <section className="plain-css-section">
      <h2>1. Plain CSS (component-level)</h2>
      <p className="plain-css-note">Button.jsx + Button.css — class names are global.</p>
      <Button>Plain CSS button</Button>
    </section>
  );
}
