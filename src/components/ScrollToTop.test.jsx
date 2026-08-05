import { describe, test, expect, vi, beforeEach } from "vitest";
import { render, fireEvent } from "@testing-library/react";
import { MemoryRouter, Routes, Route, Link } from "react-router-dom";
import ScrollToTop from "./ScrollToTop.jsx";

function TestHarness() {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <ScrollToTop />
      <Link to="/about">Go to About</Link>
      <Routes>
        <Route path="/" element={<div>Home page</div>} />
        <Route path="/about" element={<div>About page</div>} />
      </Routes>
    </MemoryRouter>
  );
}

describe("ScrollToTop", () => {
  beforeEach(() => {
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  });

  test("scrolls to top on initial mount", () => {
    render(<TestHarness />);
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
  });

  test("scrolls to top again when the route changes", async () => {
    const { getByText, findByText } = render(<TestHarness />);
    // The initial mount already triggered one call — reset so we can
    // isolate the effect of the navigation itself.
    window.scrollTo.mockClear();

    fireEvent.click(getByText("Go to About"));

    // findByText (not getByText) — the route change re-render isn't
    // guaranteed to have flushed synchronously right after .click(), so
    // this needs the retry-until-found behavior findByText provides.
    // `await getByText(...)` looked similar but doesn't actually wait for
    // anything: getByText is synchronous and throws immediately if the
    // element isn't there yet, before the `await` gets a chance to help.
    expect(await findByText("About page")).toBeInTheDocument();
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
    expect(window.scrollTo).toHaveBeenCalledTimes(1);
  });

  test("renders nothing itself (no visible output)", () => {
    const { container } = render(
      <MemoryRouter>
        <ScrollToTop />
      </MemoryRouter>
    );
    expect(container).toBeEmptyDOMElement();
  });
});
