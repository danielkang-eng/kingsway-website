# Kingsway website: launch and editing guide

## How it works

- **GitHub** stores the website's files (free).
- **Pages CMS** is the editor. Anyone you invite by email can sign in and change text, photos, pages, events and the menu, using simple forms. They don't need a GitHub account.
- **GitHub Pages** publishes the website. Every time someone saves in Pages CMS, the site rebuilds and is live about a minute later.

There is nothing to pay for. You keep the kec.org.au domain.

---

## Part 1: Launch (one time, about 45 minutes)

### 1. Create a GitHub account and repository

1. Go to github.com and sign up. Use a church address (for example admin@kec.org.au) so the account isn't tied to one person.
2. Click **New repository**. Name it `kingsway-website`, choose **Public** (free GitHub Pages needs this, and everything in it is already public on the website), and click **Create repository**.
3. On the empty repository page, click **uploading an existing file**. Unzip `kingsway-website.zip` and drag **everything inside the folder** onto the page, then click **Commit changes**.
   - The folder contains hidden items (`.pages.yml` and the `.github` folder) that must be uploaded too. On a Mac, press **Cmd + Shift + .** in Finder to show them. On Windows, turn on **View > Show > Hidden items**.

### 2. Turn on publishing

1. In the repository, go to **Settings > Pages**.
2. Under **Build and deployment > Source**, choose **GitHub Actions**.
3. Go to the **Actions** tab and wait for the green tick (about a minute). Your site is now live at `https://<your-github-name>.github.io/kingsway-website/`. Check it over before moving the domain.

### 3. Set up the editor

1. Go to app.pagescms.org and **sign in with GitHub**.
2. Follow the prompt to install the Pages CMS app on the `kingsway-website` repository.
3. Open the project. You'll see **Pages**, **Events**, **Photos and files** and **Settings** in the sidebar.

### 4. Invite other editors

1. In Pages CMS, open **Collaborators** and click **Invite collaborator**.
2. Enter their email addresses. They get a link, and can then sign in at app.pagescms.org (or kec.org.au/admin) with that email.

Tip: invite yourself at a second email address first, so you can see exactly what other editors see.

### 5. Make the contact form send email

Until this is done, the contact form opens the visitor's own email app instead.

1. Sign up for a free account at formspree.io using admin@kec.org.au.
2. Create a new form. Copy its address (it looks like `https://formspree.io/f/abcdwxyz`).
3. In Pages CMS, go to **Settings > Site settings** and paste it into **Contact form address**. Save.

### 6. Move kec.org.au to the new site

Do this last, once the leadership team is happy with the site.

1. In GitHub, go to **Settings > Pages > Custom domain**, type `www.kec.org.au` and click **Save**.
2. Log in to wherever kec.org.au's DNS is managed (if you bought the domain through Wix, it's in Wix under **Domains**). Change these records:
   - **CNAME** for `www` pointing to `<your-github-name>.github.io`
   - **A** records for `kec.org.au` (sometimes shown as `@`) pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`
3. **Do not change or delete the MX or TXT records.** They control your church email (admin@, finance@ and so on).
4. Back in GitHub Pages settings, wait for the domain check to pass, then tick **Enforce HTTPS**.
5. Once the new site is working on kec.org.au, you can cancel the Wix site plan. If the domain is registered through Wix, keep paying for the domain itself (or transfer it to another registrar).

Old addresses such as kec.org.au/about-us and /sunday automatically forward to the new pages.

---

## Part 2: Editing the site

Sign in at **app.pagescms.org** (or go to **kec.org.au/admin**). Make your change and click **Save**. The site updates in about a minute.

### What's where

| To change | Go to |
| --- | --- |
| Service time, address, email, phone, social links | Settings > Site settings |
| The bar across the top for Christmas, Easter and so on | Settings > Site settings > Announcement bar |
| Menu and footer links | Settings > Menu |
| Words, photos and buttons on a page | Pages > (the page) > Page sections |
| Events | Events |
| Upload photos or PDFs | Photos and files |

### Pages are built from sections

Each page is a stack of sections (bands across the page). In a page, under **Page sections**, you can:

- **Edit** a section by opening it.
- **Reorder** sections by dragging them.
- **Add** a section and choose its kind.
- **Remove** a section you don't need.

The kinds of section:

| Section | Good for |
| --- | --- |
| Banner (top of page) | The first thing on every page. Full-width photo (tall, short or full screen with a scroll-down arrow), text beside an arched photo, or a plain colour band. Over a full-width photo, the menu turns see-through and goes white when you scroll. A full-width photo banner can also play a short silent video over the photo (see **Banner video** below). **Words above a moving strip of photos** is the home page banner: a slow, endless strip of photos under the heading (see **Home page photo strip** below) |
| Service times and location | Sunday time and address, read from Site settings, plus extra items like kids or livestream |
| Text | Headings and paragraphs |
| Text and photo | Text beside a photo, in an arch (like the logo window) or a rectangle |
| Text and four photos (window) | Four photos arranged like the panes of the Kingsway window |
| Photo gallery | Lots of photos at once, to show what church life looks like. **Mosaic** makes the first photo big and the 6th and 7th wide, so it looks best with 7 or 14 photos. **Even grid** puts them in neat rows of three, and works well with captions |
| Cards | A row of two to four cards: with photos, with words on the photo, as coloured panels, or outlined. Cards can have an icon |
| People | Pastors, staff or leaders with photo, role and bio |
| Big statement | One large line, like the vision or a Bible verse |
| Call to action band | A heading with buttons, often at the bottom of a page |
| Questions / fold-out sections | FAQs, or long text like the Statement of Beliefs |
| Text and details card | Bank details with copy buttons |
| Link buttons with icons | Spotify, Apple Podcasts and YouTube as a list, or the "Keep exploring" grid of tiles on the home page |
| Steps or icon points | A short sequence in a row, like "Your first Sunday, step by step", or a grid of icon points, like "What happens on a Sunday?" |
| Big photo tiles | Two or three large photos side by side across the whole page, with words on top. A tile can show the Sunday service time from Site settings |
| Upcoming events | Lists events, as a list or as photo cards. Events without a photo get a branded panel. Past events disappear on their own |
| Contact form | The message form |
| Location and map | Address, parking notes, a parking map and a Google map. The full-width layout puts a dark panel with your times and address beside a big map |
| YouTube video | A video or playlist. A channel link ending in `/videos` shows your latest services, and one ending in `/live` shows the livestream |

Most sections also have **Heading alignment**, to centre the heading.

### Common jobs

- **Add an event:** Events > New event. Fill in the name, date, time, place and a one-line summary. Add a photo if you have one. It appears on the home page and Events page, and drops off after the date.
- **Christmas or Easter services:** Settings > Site settings > Announcement bar. Turn on **Show**, write the text, add a link, save. Turn it off afterwards.
- **Change the service time:** Settings > Site settings > Services. This updates every page.
- **Add a new page:** Pages > New page. Give it a title and a page address (for example `youth` makes kec.org.au/youth/). Add sections. Then add it to the menu in Settings > Menu.
- **Hide a page without deleting it:** open the page and turn off **Published**.
- **Link to part of a page:** give a section a **Section link name** (for example `kids`), then link to `/visit/#kids`.
- **Change the photos in a gallery:** open the Photo gallery section, then add, remove or drag photos. Pick photos of people doing things together, so newcomers can picture themselves here.
- **Link straight to a contact form topic:** add the topic after a `#`, in lower case with dashes. For example `/contact/#kids-program` opens the form with "Kids program" already chosen.

### Links

- A page on this site: start with a slash, like `/visit/` or `/give/`.
- Another website: paste the full address, starting with `https://`.
- An email: `mailto:admin@kec.org.au`.

### Photos

- Landscape photos about 2000 pixels wide work best for banners. Portraits (taller than wide) work best for people, and in the arched photo shapes.
- Phone photos are fine, but full-size ones (3 to 5 MB) make pages slow on phones. If you can, export a copy about 2000 pixels wide before uploading.
- **Phone photos record where they were taken.** The site is public, so before uploading a photo taken at someone's home, remove its location (on iPhone: Share > Options > turn off Location; on Android: in the photo's details, remove the location).
- Very large files (over 30 MB) are refused.
- Fill in **Photo description** with a few words about what's in the photo, for people using screen readers.
- If a photo crops badly, use **Photo focus point**: `top`, `center` or `center 30%` (smaller numbers show more of the top).
- Check you have permission to share photos of people, especially children.

### Home page photo strip

The home page banner is a slowly moving strip of photos that shows what Kingsway is like, inspired by Crossroads Canberra.

- **Change the photos:** Pages > Home > the Banner section > **Moving strip photos**. Add, remove or drag photos. 10 to 20 works well.
- **Shapes:** they repeat every 5 photos: wide, tall arch, wide, square, tall arch. Put portrait photos 2nd and 5th in each group of 5, or use **Photo focus point** to keep faces in view.
- **Keep it fast:** the strip's photos are smaller copies in the `home-strip` folder in **Photos and files**. When you add a new one, export a copy about 1200 pixels wide first if you can.
- Visitors can pause it with the button in the corner, and it stays still for anyone whose device is set to reduce motion (they can scroll it sideways instead).

### Banner video

A full-width photo banner can play a short, silent video of church life over the banner photo, like Grace City and Cross & Crown. (The home page now uses the photo strip instead, but the montage video is still in **Photos and files** if you want it back, or for social media.)

1. Upload the video (an MP4) in **Photos and files**. Keep it short (20 to 30 seconds) and under about 10 MB.
2. Open Pages > Home > the Banner section, and choose it under **Background video**.
3. If the video ends on a card with words, put the second it starts in **Loop the video before**, so the words don't sit behind the banner heading. For the Kingsway photo montage, that's `25.1`.

The banner photo shows while the video loads, and for anyone whose phone or computer is set to reduce motion or save data. A small pause button appears in the corner of the banner.

### Brand

Colours and fonts are built in, so you can't break the brand by editing. Background colours are limited to the palette from the brand review (white, warm white, mist, sand, slate, deep blue). Keep to the supplied logo files in `src/assets/logo`.

### How we write

The website is written for someone who has never been to Kingsway, and may never have been to church. These are suggestions, based on the wording on the site now:

- **Talk to the reader.** Use "you" and "we", as if you were chatting with a visitor after church.
- **Keep it short.** One idea per sentence, and two or three sentences per paragraph.
- **Answer their questions.** Headings can be the questions a newcomer has: "Bringing the kids?", "Can I come on my own?", "Where do I park?"
- **Explain church words.** If you use a word like "Reformed", "Gospel" or "growth group", say what it means in plain words, or use a simpler word.
- **Give the practical details.** Times, places, parking and what happens next help people feel at ease.
- **Make buttons specific.** "Plan your visit" and "Ask about Belong" work better than "Click here" or "Learn more".
- **Be warm, not salesy.** Invite people. Don't pressure them.

---

## Before launch: please check

- **Example events:** the three events are examples (they show an "Example" tag). Delete them or replace them with real ones.
- **Church life pages** (set up like Cross & Crown's Church Life menu): Church life (the overview), Growth groups, Discipleship triplets, Kids, Serving one another, Baptism and Care and support. The cards marked "Example" are placeholders: write the real details and turn off **Show an "Example" tag**, or delete them. Discipleship triplets, Baptism, Care and support and Serving one another are currently hidden (Published is off) and out of the menu. When one is ready, turn **Published** back on and add it to the menu in Settings > Menu. On a finished page, turn off **Show "example page" note**.
- **Care and support page:** the help numbers (000, Lifeline 13 11 14 and 1800RESPECT 1800 737 732) are real national services. Check you're happy with them, and add who to contact at Kingsway.
- **Policies page** (Resources > Policies, and in the footer): six example policies. For each one, upload the document in **Photos and files** (PDFs are fine) and paste its address into the card's **Link**, or paste a Google Drive link. Then turn off the "Example" tag. Delete any you don't have.
- **Take your next step page:** the steps are Sundays, then **Belong** (the membership course, after about six months), growth groups (four terms a year) and serving on a ministry team. Add Belong dates or more detail about the teams when you have them.
- **Resources page:** the three reading cards are examples. Add a reading plan and book recommendations, or delete the section.
- **Contact form topics:** "Growth groups", "Serving on a team" and "Belong (membership course)" open from the next step buttons. Make sure someone follows up on each. (Prayer requests were taken off the site.)
- **New wording to approve:** the wording across the site has been rewritten to be warmer and easier for newcomers, using the facts from the current site. The pastors should read it through, especially the **Who is Jesus?** page, **What kind of church are we?** on the About page, the descriptions under **Love the King** and **Live His Way**, the **Good to know** questions and **Your first Sunday, step by step** on the Sundays page, and the two **next step** cards. The Statement of Beliefs and the pastors' bios are unchanged. If you start an Explore or membership course, point the next step cards at it.
- **Podcast links:** the Spotify and Apple Podcasts links currently open a search for "Kingsway Evangelical Church". Replace them with your show's direct links in Settings > Site settings, and on the Home and Sermons pages.
- **Phone number:** add one in Site settings if you'd like it shown.
- **Contact form:** set up Formspree (Part 1, step 5).
- **Safe ministry:** many FIEC churches (including Hunter Bible Church and EV Church) have a Safe Ministry page. You may want to add one.

## For a developer

Technical notes are in `README.md`. Content lives in `src/pages`, `src/events` and `src/_data`. The section designs are in `src/_includes/sections`, and the editor's fields are defined in `.pages.yml`. If you add a new kind of section, add both a template and a block in `.pages.yml`.
