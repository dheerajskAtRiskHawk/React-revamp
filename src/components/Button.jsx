/**
 * Component-level plain CSS.
 * Import the stylesheet next to the component; class names are still GLOBAL.
 */
import "./Button.css";

export default function Button({ children }) {
  return <button className="btn">{children}</button>;
}
