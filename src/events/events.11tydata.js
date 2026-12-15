// Settings shared by every event in src/events.
export default {
  layout: "layouts/event.njk",
  eleventyComputed: {
    permalink: (data) => (data.published === false ? false : `/events/${data.page.fileSlug}/`),
    description: (data) => data.summary,
    hero_image: (data) => data.image,
  },
};
