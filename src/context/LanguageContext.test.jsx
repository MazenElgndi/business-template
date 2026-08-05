import { describe, test, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { getInitialLang, LanguageProvider, useLanguage } from "./LanguageContext.jsx";

describe("getInitialLang", () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.spyOn(window.navigator, "language", "get").mockReturnValue("en-US");
  });

  test("defaults to English with nothing stored and a non-Arabic browser language", () => {
    expect(getInitialLang()).toBe("en");
  });

  test("reads a previously-saved language back from localStorage", () => {
    window.localStorage.setItem("site-lang", "ar");
    expect(getInitialLang()).toBe("ar");
  });

  test("falls back to the browser language when nothing is stored", () => {
    vi.spyOn(window.navigator, "language", "get").mockReturnValue("ar-EG");
    expect(getInitialLang()).toBe("ar");
  });

  test("an unsupported stored value is ignored, not trusted as-is", () => {
    // e.g. leftover from a future version of this template that adds a
    // third language, then the person reopens an old build.
    window.localStorage.setItem("site-lang", "fr");
    expect(getInitialLang()).toBe("en");
  });

  test("a localStorage read error is swallowed, not thrown — falls through to the next check", () => {
    vi.spyOn(window.localStorage, "getItem").mockImplementation(() => {
      throw new Error("storage disabled (private browsing, etc.)");
    });
    vi.spyOn(window.navigator, "language", "get").mockReturnValue("ar-EG");

    expect(() => getInitialLang()).not.toThrow();
    expect(getInitialLang()).toBe("ar");
  });
});

describe("LanguageProvider / useLanguage", () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.spyOn(window.navigator, "language", "get").mockReturnValue("en-US");
  });

  test("starts on English by default and sets <html lang>/<html dir> to match", () => {
    const { result } = renderHook(() => useLanguage(), { wrapper: LanguageProvider });

    expect(result.current.lang).toBe("en");
    expect(document.documentElement.lang).toBe("en");
    expect(document.documentElement.dir).toBe("ltr");
  });

  test("toggleLang flips en -> ar -> en, updating <html lang>/<html dir> each time", () => {
    const { result } = renderHook(() => useLanguage(), { wrapper: LanguageProvider });

    act(() => result.current.toggleLang());
    expect(result.current.lang).toBe("ar");
    expect(document.documentElement.lang).toBe("ar");
    expect(document.documentElement.dir).toBe("rtl");

    act(() => result.current.toggleLang());
    expect(result.current.lang).toBe("en");
    expect(document.documentElement.lang).toBe("en");
    expect(document.documentElement.dir).toBe("ltr");
  });

  test("each toggle persists the new choice to localStorage", () => {
    const { result } = renderHook(() => useLanguage(), { wrapper: LanguageProvider });

    act(() => result.current.toggleLang());
    expect(window.localStorage.getItem("site-lang")).toBe("ar");

    act(() => result.current.toggleLang());
    expect(window.localStorage.getItem("site-lang")).toBe("en");
  });

  test("a fresh provider picks up a language saved by an earlier one (persistence across visits)", () => {
    const first = renderHook(() => useLanguage(), { wrapper: LanguageProvider });
    act(() => first.result.current.toggleLang());
    first.unmount();

    const second = renderHook(() => useLanguage(), { wrapper: LanguageProvider });
    expect(second.result.current.lang).toBe("ar");
  });

  test("useLanguage throws a clear error when called outside a LanguageProvider", () => {
    // React logs the thrown render error to console.error — expected here,
    // not a real failure, so it's silenced for just this one assertion.
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() => renderHook(() => useLanguage())).toThrow(
      "useLanguage must be called from inside a <LanguageProvider>",
    );

    consoleSpy.mockRestore();
  });
});
