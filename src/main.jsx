import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { LanguageProvider } from "./context/LanguageContext.jsx";
import { site } from "./site.config.js";
import "./index.css";

// Expose the brand colors from site.config.js as CSS variables so any
// custom CSS (not just inline styles) can reference `var(--color-theme)` /
// `var(--color-accent)` without duplicating the values.
document.documentElement.style.setProperty("--color-theme", site.themeColor);
document.documentElement.style.setProperty("--color-accent", site.accentColor);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
