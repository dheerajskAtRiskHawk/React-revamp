/**
 * Demo: Style leakage.
 * One CSS rule (.title) was written for one place, but it affects every element with class "title".
 */
import "./LeakageDemo.css";

function HeaderBlock() {
  return (
    <div className="leakage-section">
      <h3>Header block</h3>
      <span className="title">My Header Title</span>
    </div>
  );
}

function SidebarBlock() {
  return (
    <div className="leakage-section">
      <h3>Sidebar block</h3>
      <span className="title">Sidebar Title</span>
    </div>
  );
}

export default function LeakageDemo() {
  return (
    <section className="leakage-section" style={{ marginTop: "1rem" }}>
      <h2 style={{ margin: "0 0 0.5rem 0", fontSize: "1rem" }}>
        2. Style leakage
      </h2>
      <p style={{ margin: "0 0 0.75rem 0", fontSize: "0.85rem", color: "#555" }}>
        Both blocks use class <code>.title</code>. One rule in CSS styles both — changing one component can break the other.
      </p>
      <HeaderBlock />
      <SidebarBlock />
    </section>
  );
}
