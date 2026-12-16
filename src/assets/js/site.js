// Small enhancements: mobile menu, dropdowns, copy buttons, past events, contact form, banner video.
(() => {
  const body = document.body;

  // Header border once the page scrolls
  const header = document.querySelector(".site-header");
  const announce = document.querySelector(".announce");
  const seeThrough = body.classList.contains("has-photo-hero");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 8);
    // over a photo banner the header floats; keep it below the announcement bar until that scrolls away
    if (seeThrough && announce) header.style.top = Math.max(0, announce.offsetHeight - window.scrollY) + "px";
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  const toggle = document.querySelector(".menu-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = !body.classList.contains("menu-is-open");
      body.classList.toggle("menu-is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    document.querySelectorAll(".nav a").forEach((a) =>
      a.addEventListener("click", () => {
        body.classList.remove("menu-is-open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  // Dropdowns open on click as well as hover
  document.querySelectorAll(".sub-toggle").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const item = btn.closest(".has-sub");
      const open = !item.classList.contains("open");
      document.querySelectorAll(".has-sub.open").forEach((o) => {
        if (o !== item) { o.classList.remove("open"); o.querySelector(".sub-toggle").setAttribute("aria-expanded", "false"); }
      });
      item.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".has-sub")) document.querySelectorAll(".has-sub.open").forEach((o) => o.classList.remove("open"));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    document.querySelectorAll(".has-sub.open").forEach((o) => o.classList.remove("open"));
    if (body.classList.contains("menu-is-open") && toggle) { body.classList.remove("menu-is-open"); toggle.setAttribute("aria-expanded", "false"); toggle.focus(); }
  });

  // Copy buttons (bank details)
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const label = btn.querySelector("span");
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.classList.add("copied");
        if (label) label.textContent = "Copied";
      } catch (err) {
        if (label) label.textContent = "Select and copy";
      }
      setTimeout(() => { btn.classList.remove("copied"); if (label) label.textContent = "Copy"; }, 2200);
    });
  });

  // Hide events that finished since the site was last rebuilt
  const d = new Date();
  const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  document.querySelectorAll("[data-events]").forEach((list) => {
    list.querySelectorAll(".event").forEach((ev) => { if (ev.dataset.end && ev.dataset.end < today) ev.remove(); });
    if (!list.querySelector(".event")) {
      const empty = list.parentElement.querySelector(".events-empty");
      if (empty) empty.hidden = false;
      list.remove();
    }
  });

  // Contact form
  document.querySelectorAll("[data-contact-form]").forEach((form) => {
    const status = form.querySelector(".form-status");
    // A link like /contact/#prayer-request picks that topic and jumps to the form
    const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const pickTopic = () => {
      const select = form.querySelector("select[name=topic]");
      const want = location.hash.slice(1);
      if (!select || !want) return;
      const opt = [...select.options].find((o) => slug(o.value) === want);
      if (!opt) return;
      select.value = opt.value;
      form.scrollIntoView({ block: "start" });
      form.querySelector("input")?.focus({ preventScroll: true });
    };
    pickTopic();
    window.addEventListener("hashchange", pickTopic);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      if (data.get("_gotcha")) return;
      const button = form.querySelector("button[type=submit]");
      if (form.getAttribute("action")) {
        button.disabled = true;
        status.textContent = "Sending…";
        try {
          const res = await fetch(form.action, { method: "POST", body: data, headers: { Accept: "application/json" } });
          if (!res.ok) throw new Error(res.statusText);
          form.reset();
          status.textContent = "Thanks for getting in touch! We'll get back to you soon.";
        } catch (err) {
          status.textContent = `Sorry, something went wrong. Please email us at ${form.dataset.email} instead.`;
        }
        button.disabled = false;
        return;
      }
      if (document.documentElement.hasAttribute("data-preview")) {
        status.textContent = `This is a preview, so nothing was sent. On the live site this goes to ${form.dataset.email}.`;
        return;
      }
      // No form service set up yet: open an email instead
      const name = [data.get("first_name"), data.get("last_name")].filter(Boolean).join(" ");
      const subject = `${data.get("topic") || "Website enquiry"} from ${name}`;
      const text = `${data.get("message")}\n\n${name}\n${data.get("email")}${data.get("phone") ? "\n" + data.get("phone") : ""}`;
      window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
      status.textContent = `Your email app should open now. If it doesn't, email us at ${form.dataset.email}.`;
    });
  });
  // Banner video: loads and plays only when the visitor hasn't asked for less motion
  // or turned on data saver. Until then (and if it can't play) the banner photo shows.
  document.querySelectorAll(".hero-video").forEach((video) => {
    const hero = video.closest(".hero");
    const toggle = hero && hero.querySelector(".hero-video-toggle");
    const calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saver = navigator.connection && navigator.connection.saveData;
    if (calm || saver) return;
    const loopEnd = parseFloat(video.dataset.loopEnd);
    if (loopEnd > 0) {
      const check = () => { if (video.currentTime >= loopEnd) video.currentTime = 0; };
      if ("requestVideoFrameCallback" in video) {
        const tick = () => { check(); video.requestVideoFrameCallback(tick); };
        video.requestVideoFrameCallback(tick);
      } else {
        video.addEventListener("timeupdate", check);
      }
    }
    video.addEventListener("playing", () => {
      hero.classList.add("video-on");
      if (toggle) toggle.hidden = false;
    }, { once: true });
    const started = video.play();
    if (started && started.catch) started.catch(() => {});
    if (toggle) {
      toggle.addEventListener("click", () => {
        if (video.paused) {
          video.play();
          toggle.classList.remove("is-paused");
        } else {
          video.pause();
          toggle.classList.add("is-paused");
        }
      });
    }
  });
  // Moving photo strip: the pause button stops and starts it
  document.querySelectorAll(".hero-strip").forEach((hero) => {
    const toggle = hero.querySelector(".strip-toggle");
    if (toggle) toggle.addEventListener("click", () => hero.classList.toggle("is-paused"));
  });
})();
