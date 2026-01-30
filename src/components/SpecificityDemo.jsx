/**
 * Approach 4: Specificity & cascade pitfall.
 * BoxA and BoxB both use class "title" — order/specificity decide which wins.
 */
import "./SpecificityDemo.css";

function BoxA() {
  return (
    <div className="box box-a">
      <span className="title">Box A — .title</span>
    </div>
  );
}

function BoxB() {
  return (
    <div className="box box-b">
      <span className="title">Box B — same .title</span>
    </div>
  );
}

export default function SpecificityDemo() {
  return (
    <section className="specificity-section">
      <h2>4. Specificity &amp; cascade</h2>
      <p className="specificity-note">Both BoxA and BoxB use class "title". Order and specificity decide which wins.</p>
      <BoxA />
      <BoxB />
    </section>
  );
}
