import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Without this, react-router keeps the previous page's scroll position
// when navigating via <Link>/<NavLink> — this resets to top on every
// route change, matching normal multi-page site behavior.
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
