// @ts-check
import { site } from "./src/site.config.js";

/**
 * Keeps index.html's <title>/meta tags AND robots.txt/sitemap.xml in sync
 * with src/site.config.js automatically, so editing one file is still
 * enough — nobody has to remember to also touch index.html or public/
 * by hand when they rename the site or set the real domain.
 */
export function siteMetaPlugin() {
  const siteUrl = site.siteUrl.replace(/\/+$/, ""); // strip trailing slash

  return {
    name: "site-meta",

    // Runs in both `npm run dev` and `npm run build`.
    transformIndexHtml(html) {
      return html
        .replaceAll("%SITE_NAME%", site.name)
        .replaceAll("%SITE_TAGLINE%", site.tagline)
        .replaceAll("%SITE_URL%", siteUrl);
    },

    // Build-time only — robots.txt/sitemap.xml only matter for the
    // deployed site, not the local dev server.
    generateBundle() {
      const paths = site.nav.map((item) => item.path);
      if (!paths.includes("/")) paths.unshift("/");

      const urls = paths.map((p) => `  <url><loc>${siteUrl}${p}</loc></url>`).join("\n");

      const sitemap =
        `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

      const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;

      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap });
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robots });
    },
  };
}
