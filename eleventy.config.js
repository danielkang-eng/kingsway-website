import yaml from "js-yaml";
import markdownIt from "markdown-it";
import { HtmlBasePlugin } from "@11ty/eleventy";

const md = markdownIt({ html: true, linkify: true, typographer: true, breaks: false });

// Dates from the editor are stored as plain dates (2027-02-07). Treat them as
// calendar dates so they never shift a day because of time zones.
function toDate(value) {
  if (!value) return null;
  if (value instanceof Date) return value;
  const s = String(value);
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return new Date(s + "T00:00:00Z");
  return new Date(s);
}
function fmt(value, options) {
  const d = toDate(value);
  if (!d || isNaN(d)) return "";
  return new Intl.DateTimeFormat("en-AU", { timeZone: "UTC", ...options }).format(d);
}
function isoDay(value) {
  const d = toDate(value);
  return d && !isNaN(d) ? d.toISOString().slice(0, 10) : "";
}

export default function (eleventyConfig) {
  eleventyConfig.addDataExtension("yml,yaml", (contents) => yaml.load(contents));

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/images": "images" });
  eleventyConfig.addPassthroughCopy({ "src/admin": "admin" });
  eleventyConfig.addPassthroughCopy({ "src/favicon.ico": "favicon.ico" });
  eleventyConfig.addFilter("compact", (arr) => (arr || []).filter(Boolean));

  // Makes every /link work when the site is served from a sub-folder
  // (for example on GitHub Pages before the kec.org.au domain is connected).
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addGlobalData("preview", Boolean(process.env.PREVIEW));
  eleventyConfig.addGlobalData("build", { year: new Date().getFullYear(), today: new Date().toISOString().slice(0, 10) });

  // Text helpers
  eleventyConfig.addFilter("md", (s) => (s ? md.render(String(s)) : ""));
  eleventyConfig.addFilter("mdi", (s) => (s ? md.renderInline(String(s)) : ""));
  eleventyConfig.addFilter("lines", (s) => (s ? String(s).split(/\n+/).filter(Boolean) : []));

  // Date helpers
  eleventyConfig.addFilter("dateLong", (v) => fmt(v, { weekday: "long", day: "numeric", month: "long", year: "numeric" }));
  eleventyConfig.addFilter("dateMedium", (v) => fmt(v, { weekday: "long", day: "numeric", month: "long" }));
  eleventyConfig.addFilter("dayNum", (v) => fmt(v, { day: "numeric" }));
  eleventyConfig.addFilter("monthShort", (v) => fmt(v, { month: "short" }));
  eleventyConfig.addFilter("isoDay", isoDay);

  // Links: is this an outside link?
  // Links that should open in a new tab: other websites and documents such as PDFs
  eleventyConfig.addFilter("newTab", (href) => /^(https?:)?\/\//.test(String(href || "")) || /\.pdf($|[?#])/i.test(String(href || "")));
  eleventyConfig.addFilter("isExternal", (href) => /^(https?:)?\/\//.test(String(href || "")) || /^(mailto|tel):/.test(String(href || "")));

  // YouTube link -> privacy-friendly embed address
  eleventyConfig.addFilter("youtubeEmbed", (url) => {
    const u = String(url || "");
    let m = u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/);
    if (m) return `https://www.youtube-nocookie.com/embed/${m[1]}`;
    m = u.match(/channel\/UC([\w-]+)\/(videos|uploads|featured)/);
    if (m) return `https://www.youtube-nocookie.com/embed/videoseries?list=UU${m[1]}`;
    m = u.match(/channel\/(UC[\w-]+)/);
    if (m) return `https://www.youtube.com/embed/live_stream?channel=${m[1]}`;
    m = u.match(/list=([\w-]+)/);
    if (m) return `https://www.youtube-nocookie.com/embed/videoseries?list=${m[1]}`;
    return u;
  });

  // Events: published, sorted by date
  eleventyConfig.addCollection("events", (api) =>
    api
      .getFilteredByGlob("src/events/*.md")
      .filter((e) => e.data.published !== false)
      .sort((a, b) => toDate(a.data.date) - toDate(b.data.date))
  );
  // Upcoming = today or later (the browser also hides past events between rebuilds)
  eleventyConfig.addFilter("upcoming", (events) => {
    const today = new Date().toISOString().slice(0, 10);
    return (events || []).filter((e) => isoDay(e.data.end_date || e.data.date) >= today);
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    pathPrefix: process.env.PATH_PREFIX || "/",
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk"],
  };
}
