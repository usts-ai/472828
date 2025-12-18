import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders dashboard hero text", () => {
  render(<App />);
  const heroElement = screen.getByText(/Pilotage global des agences, RH et parc en temps quasi reel/i);
  expect(heroElement).toBeInTheDocument();
});
