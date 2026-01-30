/**
 * Minimal explainer: Global vs local CSS in a React SPA.
 * - Global CSS: one rule can affect many components (collision, leakage).
 * - Local scoping (CSS Modules, styled-components): styles stay with one component.
 */
import GlobalCollisionDemo from "./GlobalCollisionDemo";
import LeakageDemo from "./LeakageDemo";
import ScopedModulesDemo from "./ScopedModulesDemo";
import ScopedStyledDemo from "./ScopedStyledDemo";

export default function CssScopeExplainer() {
  return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "1.5rem", textAlign: "left" }}>
      <h1 style={{ textAlign: "center", marginBottom: "0.25rem" }}>
        CSS scope in React
      </h1>
      <p style={{ textAlign: "center", color: "#666", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
        Global styles = shared across the app. Local styles = belong to one component.
      </p>

      <GlobalCollisionDemo />
      <LeakageDemo />
      <ScopedModulesDemo />
      <ScopedStyledDemo />

      <footer style={{ textAlign: "center", fontSize: "0.8rem", color: "#888", marginTop: "2rem", paddingTop: "1rem", borderTop: "1px solid #ddd" }}>
        Use global for resets, layout, themes. Use local (Modules / styled-components) for component styling.
      </footer>
    </div>
  );
}
