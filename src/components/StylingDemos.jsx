/**
 * Page wrapper: CSS scope explainer + conditional styling explainer.
 */
import "./StylingDemos.css";
import CssScopeExplainer from "./CssScopeExplainer";
import ConditionalStylingExplainer from "./ConditionalStylingExplainer";

export default function StylingDemos() {
  return (
    <div className="styling-demos">
      <CssScopeExplainer />
      <hr style={{ margin: "2rem 0", border: "none", borderTop: "1px solid #ddd" }} />
      <ConditionalStylingExplainer />
    </div>
  );
}
