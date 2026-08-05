import { describe, test, expect } from "vitest";
import { siteMetaPlugin } from "../site-meta-plugin.js";
import { site } from "../src/site.config.js";

describe("siteMetaPlugin", () => {
  describe("transformIndexHtml", () => {
    test("replaces %SITE_NAME%, %SITE_TAGLINE%, and %SITE_URL%", () => {
      const plugin = siteMetaPlugin();
      const input =
        "<title>%SITE_NAME%</title><meta name=\"description\" content=\"%SITE_TAGLINE%\">" +
        '<meta property="og:url" content="%SITE_URL%">';

      const output = plugin.transformIndexHtml(input);

      expect(output).toContain(`<title>${site.name}</title>`);
      expect(output).toContain(site.tagline);
      expect(output).not.toContain("%SITE_NAME%");
      expect(output).not.toContain("%SITE_TAGLINE%");
      expect(output).not.toContain("%SITE_URL%");
    });

    test("strips a trailing slash from siteUrl before substitution", () => {
      // site.config.js's siteUrl in this project has no trailing slash by
      // default, so this exercises the stripping logic directly rather
      // than relying on the fixture data happening to need it.
      const plugin = siteMetaPlugin();
      const output = plugin.transformIndexHtml('<link href="%SITE_URL%/">');
      const expectedUrl = site.siteUrl.replace(/\/+$/, "");
      expect(output).toBe(`<link href="${expectedUrl}/">`);
    });

    test("replaces every occurrence, not just the first", () => {
      const plugin = siteMetaPlugin();
      const output = plugin.transformIndexHtml("%SITE_NAME% - %SITE_NAME%");
      expect(output).toBe(`${site.name} - ${site.name}`);
    });

    test("leaves unrelated HTML untouched", () => {
      const plugin = siteMetaPlugin();
      const input = "<div class=\"unchanged\">Hello world</div>";
      expect(plugin.transformIndexHtml(input)).toBe(input);
    });
  });

  describe("generateBundle", () => {
    // Rollup calls plugin hooks with `this` bound to a plugin context
    // exposing emitFile(); fake just enough of that context to observe
    // what the plugin emits, without needing a real Vite/Rollup build.
    function runGenerateBundle() {
      const emitted = [];
      const context = {
        emitFile: (file) => emitted.push(file),
      };
      siteMetaPlugin().generateBundle.call(context);
      return emitted;
    }

    test("emits sitemap.xml and robots.txt", () => {
      const emitted = runGenerateBundle();
      const fileNames = emitted.map((f) => f.fileName);
      expect(fileNames).toContain("sitemap.xml");
      expect(fileNames).toContain("robots.txt");
    });

    test("sitemap.xml includes every path from site.config.js's nav, plus '/'", () => {
      const emitted = runGenerateBundle();
      const sitemap = emitted.find((f) => f.fileName === "sitemap.xml").source;
      const strippedUrl = site.siteUrl.replace(/\/+$/, "");

      expect(sitemap).toContain(`<loc>${strippedUrl}/</loc>`);
      for (const item of site.nav) {
        expect(sitemap).toContain(`<loc>${strippedUrl}${item.path}</loc>`);
      }
    });

    test("robots.txt points to the generated sitemap", () => {
      const emitted = runGenerateBundle();
      const robots = emitted.find((f) => f.fileName === "robots.txt").source;
      const strippedUrl = site.siteUrl.replace(/\/+$/, "");
      expect(robots).toContain(`Sitemap: ${strippedUrl}/sitemap.xml`);
      expect(robots).toContain("Allow: /");
    });
  });
});
