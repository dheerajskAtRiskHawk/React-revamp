/**
 * Conditional styling: classes vs inline styles vs CSS-in-JS.
 * One component that explains and demos all approaches.
 */
import { useState } from "react";
import styled from "styled-components";
import styles from "./Panel.module.css";

const sectionStyle = {
  marginBottom: "1.5rem",
  padding: "1rem",
  background: "#fafafa",
  border: "1px solid #eee",
  borderRadius: "8px",
};

const headingStyle = { margin: "0 0 0.5rem 0", fontSize: "1rem", color: "#333" };
const subheadingStyle = { margin: "0.5rem 0 0.25rem 0", fontSize: "0.95rem", color: "#555" };
const paraStyle = { margin: "0 0 0.5rem 0", fontSize: "0.9rem", color: "#555", lineHeight: 1.5 };
const codeStyle = {
  display: "block",
  padding: "0.5rem 0.75rem",
  background: "#f0f0f0",
  borderRadius: "4px",
  fontSize: "0.8rem",
  fontFamily: "monospace",
  overflow: "auto",
  margin: "0.5rem 0",
};

// —— Demo 1: Conditional classes (CSS Module) ——
function PanelWithClasses() {
  const [open, setOpen] = useState(false);
  return (
    <div style={sectionStyle}>
      <h3 style={subheadingStyle}>Demo: show/hide with conditional classes</h3>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        style={{ padding: "0.4rem 0.8rem", cursor: "pointer", marginRight: "0.5rem" }}
      >
        Toggle
      </button>
      <div className={`${styles.panelBox} ${open ? styles.show : styles.hide}`}>
        Panel content (CSS transitions)
      </div>
    </div>
  );
}

// —— Demo 2: Inline styles ——
function PanelWithStyles() {
  const [open, setOpen] = useState(false);
  return (
    <div style={sectionStyle}>
      <h3 style={subheadingStyle}>Demo: show/hide with inline styles</h3>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        style={{ padding: "0.4rem 0.8rem", cursor: "pointer", marginRight: "0.5rem" }}
      >
        Toggle
      </button>
      <div
        style={{
          marginTop: "0.5rem",
          padding: "0.75rem 1rem",
          background: "#f0f0f0",
          borderRadius: "6px",
          border: "1px solid #ddd",
          opacity: open ? 1 : 0,
          visibility: open ? "visible" : "hidden",
        }}
      >
        Panel content (no transitions)
      </div>
    </div>
  );
}

// —— Demo 3: Styled-components (CSS-in-JS props) ——
const StyledPanel = styled.div`
  margin-top: 0.5rem;
  padding: 0.75rem 1rem;
  background: #f0f0f0;
  border-radius: 6px;
  border: 1px solid #ddd;
  visibility: ${(props) => (props.open ? "visible" : "hidden")};
`;

function PanelWithStyled() {
  const [open, setOpen] = useState(false);
  return (
    <div style={sectionStyle}>
      <h3 style={subheadingStyle}>Demo: show/hide with styled-components</h3>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        style={{ padding: "0.4rem 0.8rem", cursor: "pointer", marginRight: "0.5rem" }}
      >
        Toggle
      </button>
      <StyledPanel open={open}>Panel content (props-driven)</StyledPanel>
    </div>
  );
}

export default function ConditionalStylingExplainer() {
  return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "1.5rem", textAlign: "left" }}>
      <h1 style={{ textAlign: "center", marginBottom: "0.25rem" }}>
        Conditional styling
      </h1>
      <p style={{ textAlign: "center", color: "#666", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
        Classes vs inline styles vs CSS-in-JS for state-driven UI
      </p>

      {/* 1. Core problem */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>1. The core problem</h2>
        <p style={paraStyle}>
          In real apps, UI often changes based on state: show/hide panels, active tabs, expanded menus.
          In React, this can be done in two main ways: toggling CSS classes, or toggling inline styles / CSS-in-JS props.
          Both work, but they solve different problems.
        </p>
      </section>

      {/* 2. Conditional classes */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>2. Conditional classes (CSS-first)</h2>
        <p style={paraStyle}>
          State switches between class names. Styling logic lives in CSS; React only decides which class to apply.
        </p>
        <pre style={codeStyle}>{`<div className={open ? styles.show : styles.hide}>
  Content
</div>`}</pre>
      </section>

      {/* 3. Why conditional classes are powerful */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>3. Why conditional classes are powerful</h2>
        <p style={paraStyle}>
          Using classes lets you use full CSS: transitions, animations, media queries, pseudo-selectors.
          This is not possible with inline styles alone.
        </p>
        <pre style={codeStyle}>{`.show { opacity: 1; transform: translateY(0); }
.hide {
  opacity: 0; transform: translateY(-10px);
  pointer-events: none;
  transition: opacity 0.3s ease, transform 0.3s ease;
}`}</pre>
      </section>

      {/* 4. Demo: classes */}
      <PanelWithClasses />

      {/* 5. Conditional inline styles */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>5. Conditional inline styles (JS-first)</h2>
        <p style={paraStyle}>
          Styles are toggled directly in JSX. Logic and styling live together in JavaScript.
        </p>
        <pre style={codeStyle}>{`<div style={{
  visibility: open ? "visible" : "hidden",
  opacity: open ? 1 : 0,
}}>
  Content
</div>`}</pre>
      </section>

      {/* 6. Demo: inline */}
      <PanelWithStyles />

      {/* 7. Styled-components */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>7. Conditional styling in styled-components</h2>
        <p style={paraStyle}>
          Styled-components sit between classes and inline styles: expressive and component-scoped.
        </p>
        <pre style={codeStyle}>{`const Panel = styled.div\`
  opacity: \${(props) => (props.open ? 1 : 0)};
  visibility: \${(props) => (props.open ? "visible" : "hidden")};
\`;`}</pre>
      </section>

      <PanelWithStyled />

      {/* 8. Key differences */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>8. Key differences at a glance</h2>
        <ul style={{ margin: "0 0 0.5rem 0", paddingLeft: "1.25rem", fontSize: "0.9rem", color: "#555" }}>
          <li><strong>Classes</strong> → CSS-driven, animation-friendly, scalable</li>
          <li><strong>Inline styles</strong> → Quick, simple, limited</li>
          <li><strong>CSS-in-JS props</strong> → Flexible, expressive, component-focused</li>
        </ul>
      </section>

      {/* 9. When to prefer classes */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>9. When to prefer classes</h2>
        <p style={paraStyle}>
          Use conditional classes when you need transitions or animations, media queries, clean separation of logic and styling, or complex UI behavior.
        </p>
      </section>

      {/* 10. When inline is acceptable */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>10. When inline styles are acceptable</h2>
        <p style={paraStyle}>
          Inline styles are fine when only one or two values change, styles are purely dynamic, and no hover, animation, or responsiveness is needed.
        </p>
      </section>

      {/* 11. Takeaway */}
      <section style={sectionStyle}>
        <h2 style={headingStyle}>11. Final takeaway</h2>
        <p style={paraStyle}>
          If the UI moves, animates, or responds to layout changes, use classes.
          If the UI only tweaks a value, inline styles are acceptable.
          Default to CSS classes for scalable, interactive UI; reach for inline styles only when the problem is small and contained.
        </p>
      </section>

      <footer style={{ textAlign: "center", fontSize: "0.8rem", color: "#888", marginTop: "2rem", paddingTop: "1rem", borderTop: "1px solid #ddd" }}>
        Conditional classes and conditional styles both solve the same problem at different levels of complexity.
      </footer>
    </div>
  );
}
