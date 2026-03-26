/**
 * Unit tests for React components.
 *
 * Tests rendering and interaction of the key UI components.
 */
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import CategoryFilter from "@/components/CategoryFilter";

// Mock next/image to avoid issues in test environment
jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />;
  },
}));

// Mock next/link to render a plain <a>
jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}));

describe("CategoryFilter", () => {
  it("should render the 'All' button and all category buttons", () => {
    const onSelect = jest.fn();
    render(<CategoryFilter activeCategory={undefined} onSelect={onSelect} />);

    expect(screen.getByText("All")).toBeInTheDocument();
    expect(screen.getByText("Necklaces")).toBeInTheDocument();
    expect(screen.getByText("Bracelets")).toBeInTheDocument();
    expect(screen.getByText("Earrings")).toBeInTheDocument();
    expect(screen.getByText("Rings")).toBeInTheDocument();
    expect(screen.getByText("Embroidery")).toBeInTheDocument();
    expect(screen.getByText("Other")).toBeInTheDocument();
  });

  it("should call onSelect with the category when a button is clicked", () => {
    const onSelect = jest.fn();
    render(<CategoryFilter activeCategory={undefined} onSelect={onSelect} />);

    fireEvent.click(screen.getByText("Necklaces"));
    expect(onSelect).toHaveBeenCalledWith("necklace");
  });

  it("should call onSelect with undefined when 'All' is clicked", () => {
    const onSelect = jest.fn();
    render(<CategoryFilter activeCategory="necklace" onSelect={onSelect} />);

    fireEvent.click(screen.getByText("All"));
    expect(onSelect).toHaveBeenCalledWith(undefined);
  });

  it("should mark the active category button as pressed", () => {
    const onSelect = jest.fn();
    render(<CategoryFilter activeCategory="bracelet" onSelect={onSelect} />);

    const braceletButton = screen.getByText("Bracelets");
    expect(braceletButton).toHaveAttribute("aria-pressed", "true");

    const allButton = screen.getByText("All");
    expect(allButton).toHaveAttribute("aria-pressed", "false");
  });
});
