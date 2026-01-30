/**
 * Demo: Local scoping with styled-components.
 * Styles live in JS and are scoped to each component — no class names, no collisions.
 */
import styled from "styled-components";

const Section = styled.section`
  padding: 0.75rem;
  margin-top: 1rem;
  margin-bottom: 0.5rem;
  background: #f0f8ff;
  border-radius: 6px;
`;

const Box = styled.div`
  padding: 0.75rem;
  margin-bottom: 0.5rem;
  background: white;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
`;

const Heading = styled.h3`
  margin: 0 0 0.5rem 0;
  font-size: 0.9rem;
  color: #333;
`;

/* Two different styled buttons — each has its own unique class under the hood. */
const NavBtn = styled.button`
  padding: 0.5rem 1rem;
  background: teal;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  &:hover {
    background: #006666;
  }
`;

const CardBtn = styled.button`
  padding: 0.5rem 1rem;
  background: coral;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  &:hover {
    background: #e05a4a;
  }
`;

export default function ScopedStyledDemo() {
  return (
    <Section>
      <h2 style={{ margin: "0 0 0.5rem 0", fontSize: "1rem" }}>
        4. Local scoping: styled-components
      </h2>
      <p style={{ margin: "0 0 0.75rem 0", fontSize: "0.85rem", color: "#555" }}>
        Styles are in JS and scoped to each component. No global class names → no collisions.
      </p>
      <Box>
        <Heading>Nav (styled component)</Heading>
        <NavBtn>Nav Button</NavBtn>
      </Box>
      <Box>
        <Heading>Card (different styled component)</Heading>
        <CardBtn>Card Button</CardBtn>
      </Box>
    </Section>
  );
}
