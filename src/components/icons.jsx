// Small, consistent line icons — replaces raw emoji (✨🚀🛠️💬), which
// render differently across Windows/macOS/Android and don't reskin
// convincingly for every business type. No new dependency: plain inline
// SVG, sized/colored via `currentColor` so they inherit the surrounding
// text color automatically.
//
// Add a new one by following the same shape (24x24 viewBox, stroke-based)
// and registering it in the `icons` map below; reference it from
// site.config.js's `services[].icon` by key.

/* eslint-disable react-refresh/only-export-components -- this file is a
   small icon registry (4 tiny components + a lookup map), not a page or a
   stateful component; losing Fast Refresh's state-preserving hot-reload
   here just means a full reload on edit, which is a non-issue for icons. */

function Sparkle(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"
      />
      <circle cx="12" cy="12" r="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Rocket(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3c2.8 1.6 4.5 4.4 4.5 8 0 2-1 4-2.2 5.2L12 18l-2.3-1.8C8.5 15 7.5 13 7.5 11c0-3.6 1.7-6.4 4.5-8Z"
      />
      <circle cx="12" cy="10.5" r="1.5" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 16.5 7 21l3-1.5M15 16.5l2 4.5-3-1.5"
      />
    </svg>
  );
}

function Tools(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.5 6.5a3.5 3.5 0 0 1-4.6 4.6l-5.4 5.4a1.5 1.5 0 0 0 2.1 2.1l5.4-5.4a3.5 3.5 0 0 1 4.6-4.6l-2.6 2.6-1.6-1.6 2.5-2.5Z"
      />
    </svg>
  );
}

function Chat(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 12a8 8 0 1 1 3.5 6.6L4 20l1.2-3.6A7.9 7.9 0 0 1 4 12Z"
      />
    </svg>
  );
}

export const icons = { sparkle: Sparkle, rocket: Rocket, tools: Tools, chat: Chat };
