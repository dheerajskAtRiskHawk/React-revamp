/**
 * Demo: Global CSS + class name collision.
 * Both components use the same class name "button" → they get the same style.
 * In a real app, another file could define .button too and override this.
 */
import "./GlobalCollisionDemo.css";

function NavButton() {
  return (
    <div className="collision-box">
      <h3>Nav (wants its own style)</h3>
      <button className="button">Nav Button</button>
    </div>
  );
}

function CardButton() {
  return (
    <div className="collision-box">
      <h3>Card (wants its own style)</h3>
      <button className="button">Card Button</button>
    </div>
  );
}

export default function GlobalCollisionDemo() {
  return (
    <section className="collision-box" style={{ marginTop: "1rem" }}>
      <h2 style={{ margin: "0 0 0.5rem 0", fontSize: "1rem" }}>
        1. Global CSS + class name collision
      </h2>
      <p style={{ margin: "0 0 0.75rem 0", fontSize: "0.85rem", color: "#555" }}>
        One rule <code>.button</code> — both buttons look the same. No way to have different styles per component without more specific selectors or different names.
      </p>
      <NavButton />
      <CardButton />
    </section>
  );
}
