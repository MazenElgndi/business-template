import { describe, test, expect, vi, beforeEach, afterEach } from "vitest";
import { render, act } from "@testing-library/react";
import { useReveal } from "./useReveal.js";

/** Minimal stand-in for the browser's IntersectionObserver — jsdom
 * doesn't implement it, and the real one can't fire in a headless test
 * anyway (there's no actual viewport/scrolling here). Records every
 * instance created so tests can grab one and fire its callback by hand,
 * the same shape a real intersection event has. */
class MockIntersectionObserver {
  static instances = [];

  constructor(callback) {
    this.callback = callback;
    this.disconnected = false;
    MockIntersectionObserver.instances.push(this);
  }

  observe() {}

  disconnect() {
    this.disconnected = true;
  }

  trigger(isIntersecting) {
    this.callback([{ isIntersecting }]);
  }
}

function mockMatchMedia(reducedMotion) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query) => ({
      matches: query.includes("prefers-reduced-motion") ? reducedMotion : false,
      media: query,
    })),
  );
}

/** Renders the hook the same way a real component would: ref attached to
 * an actual DOM node, state reflected in the rendered output — rather
 * than calling the hook in isolation, where ref.current would just stay
 * null and mask real behavior. */
function Harness(props) {
  const { ref, isRevealed } = useReveal(props);
  return <div ref={ref}>{isRevealed ? "revealed" : "hidden"}</div>;
}

describe("useReveal", () => {
  beforeEach(() => {
    MockIntersectionObserver.instances = [];
    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test("prefers-reduced-motion short-circuit: already revealed on the very first render", () => {
    mockMatchMedia(true);
    const { container } = render(<Harness />);

    // Checked on first render, not "eventually" — reading the preference
    // synchronously (useState's lazy initializer, not an effect) is what
    // stops a hidden-then-shown flash from ever happening for someone who
    // explicitly asked for less motion.
    expect(container.textContent).toBe("revealed");
    // And no observer was even created — nothing to disconnect later, no
    // scroll-triggered work for content that's already fully visible.
    expect(MockIntersectionObserver.instances).toHaveLength(0);
  });

  test("normal motion: hidden until the element intersects, then reveals", () => {
    mockMatchMedia(false);
    const { container } = render(<Harness />);

    expect(container.textContent).toBe("hidden");

    const [observer] = MockIntersectionObserver.instances;
    act(() => observer.trigger(true));

    expect(container.textContent).toBe("revealed");
  });

  test("a non-intersecting callback (scrolled near, not yet in view) does not reveal early", () => {
    mockMatchMedia(false);
    const { container } = render(<Harness />);

    const [observer] = MockIntersectionObserver.instances;
    act(() => observer.trigger(false));

    expect(container.textContent).toBe("hidden");
  });

  test("disconnects the observer after the first reveal — a one-time animation, not a re-triggering one", () => {
    mockMatchMedia(false);
    render(<Harness />);
    const [observer] = MockIntersectionObserver.instances;

    act(() => observer.trigger(true));

    expect(observer.disconnected).toBe(true);
  });

  test("fails open when IntersectionObserver isn't available: reveals immediately rather than staying hidden forever", () => {
    mockMatchMedia(false);
    vi.stubGlobal("IntersectionObserver", undefined);

    const { container } = render(<Harness />);

    expect(container.textContent).toBe("revealed");
  });
});
