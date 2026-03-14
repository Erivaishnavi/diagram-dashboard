import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders dashboard", () => {
  render(<App />);
  const headerElement = screen.getByText(/DiagramOS/i);
  expect(headerElement).toBeInTheDocument();
});
