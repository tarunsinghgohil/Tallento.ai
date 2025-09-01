import { render, screen } from "@testing-library/react";
import Header from "@/components/Header";

describe("Header Component", () => {
  test("renders logo and tagline", () => {
    render(<Header />);
    expect(screen.getByText(/Tallento.ai/i)).toBeInTheDocument();
    expect(screen.getByText(/Where AI Meets Ambition/i)).toBeInTheDocument();
  });

  test("renders navigation items", () => {
    render(<Header />);
    expect(screen.getByText(/Job Category/i)).toBeInTheDocument();
    expect(screen.getByText(/Find Jobs/i)).toBeInTheDocument();
    expect(screen.getByText(/\+ Post a Job/i)).toBeInTheDocument();
  });

  test("renders notification badge", () => {
    render(<Header />);
    expect(screen.getByText("29")).toBeInTheDocument();
  });

  test("renders profile image", () => {
    render(<Header />);
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("alt", "Profile");
  });
});
