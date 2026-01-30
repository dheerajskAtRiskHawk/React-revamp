import { useState } from "react";
import BadTimer from "./components/BadTimer";
import "./App.css";

/**
 * Unmount the timer: click "Hide timer". We stop rendering <BadTimer />,
 * so React unmounts it. The interval inside BadTimer is never cleared,
 * so onTick (console.log) keeps firing — open DevTools console to see.
 */
function App() {
  const [showTimer, setShowTimer] = useState(true);

  const onTick = () => {
    console.log("Tick (timer still running)");
  };

  return (
    <div className="app">
      <h1>Timer without cleanup</h1>
      <p className="intro">
        Click "Hide timer" to unmount it. The timer has no cleanup, so the
        interval keeps running — check the console.
      </p>
      <section className="card demo-section">
        <div className="demo-header">
          <h2>Bad timer</h2>
          <button onClick={() => setShowTimer((s) => !s)}>
            {showTimer ? "Hide" : "Show"} timer
          </button>
        </div>
        {showTimer && (
          <div className="demo-content">
            <BadTimer onTick={onTick} />
          </div>
        )}
        {!showTimer && (
          <p className="muted">Timer is unmounted. Console should still be logging.</p>
        )}
      </section>
    </div>
  );
}

export default App;
