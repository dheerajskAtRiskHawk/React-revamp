/**
 * Approach 3: Inline styles — JS object, good for dynamic/conditional values.
 */
import { useState } from "react";
import "./InlineStylesDemo.css";

export default function InlineStylesDemo() {
  const [active, setActive] = useState(false);

  const boxStyle = {
    padding: "0.75rem 1rem",
    borderRadius: 8,
    background: active ? "#c8e6c9" : "#ffecb3",
    border: `2px solid ${active ? "#2e7d32" : "#f9a825"}`,
  };

  return (
    <section className="inline-styles-section">
      <h2>3. Inline styles</h2>
      <p className="inline-styles-note">Good for dynamic/conditional values (e.g. theme, state).</p>
      <div style={{
        padding: "0.75rem 1rem",
        borderRadius: 8,
        background: active ? "#c8e6c9" : "#ffecb3",
        border: `2px solid ${active ? "#2e7d32" : "#f9a825"}`,
      }}>
        Inline box — state: {active ? "active" : "inactive"}
      </div>
      <button type="button" className="inline-styles-toggle" onClick={() => setActive((a) => !a)}>
        Toggle
      </button>
    </section>
  );
}
