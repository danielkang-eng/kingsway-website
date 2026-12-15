# Kingsway Evangelical Church website

The website for Kingsway Evangelical Church, Ermington (kec.org.au).

- **Editing:** everything is edited in [Pages CMS](https://app.pagescms.org). Editors are invited by email and don't need to touch any code. The editor's fields are set up in `.pages.yml`.
- **Building:** [Eleventy](https://www.11ty.dev) turns the content into a fast, plain HTML website.
- **Hosting:** GitHub Pages, published automatically by `.github/workflows/deploy.yml` whenever anything changes (and once a day, so past events drop off).

## Where things live

| What | File |
| --- | --- |
| Pages and their sections | `src/pages/*.md` |
| Events | `src/events/*.md` |
| Service times, address, email, social links, announcement bar | `src/_data/site.yml` |
| Menu and footer links | `src/_data/navigation.yml` |
| Photos and uploads | `src/images/` |
| Logo files | `src/assets/logo/` |
| Section designs (one per section type) | `src/_includes/sections/*.njk` |
| Colours, fonts and layout | `src/assets/css/site.css` |

Each page is a list of sections (banner, text, text and photo, cards, people, events, and so on). Editors add, remove and reorder sections in Pages CMS. To add a new kind of section, add a template in `src/_includes/sections/` and a matching block in `.pages.yml`.

## Working on it locally (optional)

You only need this to change the design. Content changes are done in Pages CMS.

```
npm install
npm start        # preview at http://localhost:8080
npm run build    # build the site into _site/
```

## Brand

Colours, fonts and logo follow the 2026 logo modernisation (Option B: Newsreader lettering, Outfit for everything else). Fonts are served from this site under the SIL Open Font License.
