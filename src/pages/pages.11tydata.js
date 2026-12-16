// Settings shared by every page in src/pages.
// The page address comes from its "slug" field: "home" is the front page, "give" becomes /give/.
export default {
  layout: "layouts/page.njk",
  eleventyComputed: {
    slug: (data) => data.slug || data.page.fileSlug,
    permalink: (data) => {
      if (data.published === false) return false;
      const slug = String(data.slug || data.page.fileSlug).replace(/^\/+|\/+$/g, "");
      return slug === "home" || slug === "" ? "/" : `/${slug}/`;
    },
    hero_image: (data) => {
      const hero = (data.sections || []).find((s) => s.type === "hero" && (s.image || (s.photos && s.photos.length)));
      return hero ? hero.image || hero.photos[0].image : undefined;
    },
  },
};
