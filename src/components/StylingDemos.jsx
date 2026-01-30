/**
 * Page wrapper: title + the five styling-approach demos.
 */
import "./StylingDemos.css";
import PlainCssDemo from "./PlainCssDemo";
import CssModulesDemo from "./CssModulesDemo";
import InlineStylesDemo from "./InlineStylesDemo";
import SpecificityDemo from "./SpecificityDemo";
import StyledComponentsDemo from "./StyledComponentsDemo";

export default function StylingDemos() {
  return (
    <div className="styling-demos">
      <h1>Styling in React</h1>
      <p className="styling-demos-subtitle">Minimal examples — context decides which approach to use.</p>
      <PlainCssDemo />
      <CssModulesDemo />
      <InlineStylesDemo />
      <SpecificityDemo />
      <StyledComponentsDemo />
      <footer className="styling-demos-footer">
        Global: index.css · Component: *.css · Modules: *.module.css · Inline: style object · CSS-in-JS: styled-components
      </footer>
    </div>
  );
}
