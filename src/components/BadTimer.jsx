import { useState, useEffect } from "react";

/**
 * BadTimer: setInterval WITHOUT cleanup (intentionally wrong)
 * - When this component unmounts, the interval keeps running.
 * - We pass onTick to the parent so the parent can show that ticks
 *   still happen after unmount (proof the timer is still running).
 */
const BadTimer = ({ onTick }) => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSeconds((prev) => prev + 1);
      onTick?.(); // parent can count ticks — still runs after unmount!
    }, 1000);

    // NO cleanup — interval is never cleared
    // return () => clearInterval(intervalId);
  }, [onTick]);

  return <p>Seconds: {seconds}</p>;
};

export default BadTimer;
