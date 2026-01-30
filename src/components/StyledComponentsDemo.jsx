/**
 * Approach: Styled Components (CSS-in-JS).
 * Styles live in JS, scoped to the component. No class-name collisions.
 */
import styled from "styled-components";

const Section = styled.section`
  margin-bottom: 2rem;
  padding: 1rem;
  background: #f5f5f5;
  border-radius: 8px;
`;

const Heading = styled.h2`
  margin: 0 0 0.5rem 0;
  font-size: 1rem;
  color: #333;
`;

const Note = styled.p`
  margin: 0 0 0.75rem 0;
  font-size: 0.85rem;
  color: #555;
`;

const StyledButton = styled.button`
  padding: 0.5rem 1rem;
  background: #7b1fa2;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  &:hover {
    background: #6a1b9a;
  }
`;

export default function StyledComponentsDemo() {
  return (
    <Section>
      <Heading>5. Styled Components (CSS-in-JS)</Heading>
      <Note>Styles in JS, scoped automatically. Good for design systems and component-driven teams.</Note>
      <StyledButton>Styled Components button</StyledButton>
    </Section>
  );
}
