import { render, screen } from "@testing-library/react";
import HeroBanner from "@/components/HeroBanner";

describe("HeroBanner Component", () => {
  test("renders main heading", () => {
    render(<HeroBanner />);
    expect(screen.getByText(/Find Your Dream Job Now/i)).toBeInTheDocument();
  });

  test("renders search bar elements", () => {
    render(<HeroBanner />);
    expect(screen.getByRole("combobox")).toBeInTheDocument(); // dropdown
    expect(screen.getByPlaceholderText(/Search by title/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Find Jobs/i })).toBeInTheDocument();
  });

  test("renders suggested tags", () => {
    render(<HeroBanner />);
    expect(screen.getByText(/Social Science Teacher/i)).toBeInTheDocument();
    expect(screen.getByText(/Math Faculty/i)).toBeInTheDocument();
  });

  test("renders features grid items", () => {
    render(<HeroBanner />);
    expect(screen.getByText(/Verified Jobs/i)).toBeInTheDocument();
    expect(screen.getByText(/Top Companies/i)).toBeInTheDocument();
    expect(screen.getByText(/Privacy First/i)).toBeInTheDocument();
  });

  test("renders stats cards", () => {
    render(<HeroBanner />);
    expect(screen.getByText(/Jobs Available/i)).toBeInTheDocument();
    expect(screen.getByText(/Companies Hiring/i)).toBeInTheDocument();
    expect(screen.getByText(/Candidates/i)).toBeInTheDocument();
  });
});
