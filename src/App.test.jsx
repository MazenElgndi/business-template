import { describe, test, expect, vi, beforeEach } from "vitest";
import { render, fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App.jsx";
import { LanguageProvider } from "./context/LanguageContext.jsx";

// Unit tests cover LanguageContext and useReveal in isolation. This one
// exists for a different reason: Round 4/5 and Round 2/3 in this same
// project both shipped infrastructure that looked right per-file and
// turned out broken the first time anyone actually ran it end-to-end.
// This mounts the real App, through the real Header, the way a visitor
// actually hits it — the only way to catch "the pieces don't actually
// fit together" instead of just "each piece works alone".
function renderApp() {
  return render(
    <MemoryRouter initialEntries={["/"]}>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  // Each test below assumes it's starting from English — without this,
  // whichever language the previous test left in localStorage carries
  // into the next one (this is exactly what broke the first version of
  // this file: test 2 silently started in Arabic because test 1 had
  // already toggled and persisted it).
  window.localStorage.clear();
  // Full App renders the real ScrollToTop, which calls window.scrollTo()
  // on every route — unimplemented in jsdom, so it logs a "not
  // implemented" error on every render otherwise. Same mitigation as
  // ScrollToTop.test.jsx.
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
});

describe("language toggle, end to end", () => {
  test("clicking the header toggle swaps visible nav text to Arabic and flips <html dir>", () => {
    renderApp();

    // English by default (no stored preference, jsdom's default
    // navigator.language isn't Arabic) — the real nav label, not a
    // mocked one.
    expect(screen.getAllByText("About")[0]).toBeInTheDocument();
    expect(document.documentElement.dir).toBe("ltr");

    // The desktop toggle button's accessible name in English mode is the
    // language it switches TO.
    fireEvent.click(screen.getAllByRole("button", { name: "العربية" })[0]);

    expect(screen.getAllByText("من نحن")[0]).toBeInTheDocument(); // "About", translated
    expect(screen.queryByText("About")).not.toBeInTheDocument();
    expect(document.documentElement.dir).toBe("rtl");
    expect(document.documentElement.lang).toBe("ar");
  });

  test("toggling back to English restores the original nav text and ltr", () => {
    renderApp();

    fireEvent.click(screen.getAllByRole("button", { name: "العربية" })[0]);
    fireEvent.click(screen.getAllByRole("button", { name: "English" })[0]);

    expect(screen.getAllByText("About")[0]).toBeInTheDocument();
    expect(document.documentElement.dir).toBe("ltr");
  });

  test("footer chrome text is translated too, not just the header nav", () => {
    renderApp();

    expect(screen.getByText("Quick Links")).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole("button", { name: "العربية" })[0]);

    expect(screen.getByText("روابط سريعة")).toBeInTheDocument();
    expect(screen.queryByText("Quick Links")).not.toBeInTheDocument();
  });
});
