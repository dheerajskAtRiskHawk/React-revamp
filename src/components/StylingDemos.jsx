/**
 * Page wrapper: CSS scope explainer + the five styling-approach demos.
 */
import "./StylingDemos.css";
import CssScopeExplainer from "./CssScopeExplainer";
import PlainCssDemo from "./PlainCssDemo";
import CssModulesDemo from "./CssModulesDemo";
import InlineStylesDemo from "./InlineStylesDemo";
import SpecificityDemo from "./SpecificityDemo";
import StyledComponentsDemo from "./StyledComponentsDemo";

export default function StylingDemos() {
  return (
    <div className="styling-demos">
      <CssScopeExplainer />
      <hr style={{ margin: "2rem 0", border: "none", borderTop: "1px solid #ddd" }} />
      
    </div>
  );
}
