export const cocktailConfig = {
  groom: "Shubham",
  bride: "Chhavi",
  // Set dateISO (e.g. "2027-02-07T20:00:00+05:30") once confirmed.
  dateISO: "",
  endISO: "",
  shortDate: "Date TBA",
  dateLabel: "Date & Time To Be Announced",
  venue: {
    name: "Venue To Be Announced",
    address: "Location details and Google Maps directions will be shared soon.",
    hint: "Dress Code · Black & Gold Cocktail Glam",
    mapsUrl: "",
    mapEmbed: ""
  },
  chapters: [
    {
      name: "Welcome Toast",
      meta: "Evening · Arrival",
      note: "Signature cocktails, warm conversations & golden hour light.",
      venue: "Venue To Be Announced"
    },
    {
      name: "Music & Dance",
      meta: "Night · Celebration",
      note: "Live music, curated beats & unforgettable moments on the dance floor.",
      venue: "Venue To Be Announced"
    },
    {
      name: "Dinner & Cheers",
      meta: "Late Evening · Feast",
      note: "An opulent spread shared with family and friends under chandelier glow.",
      venue: "Venue To Be Announced"
    }
  ]
};

// Rain-light helper
function populateRain(el, count) {
  if (!el) return;
  for (let i = 0; i < count; i += 1) {
    const s = document.createElement("span");
    const left = ((i + 0.5) / count) * 100 + (i % 3) * 0.6;
    const delay = (i % 7) * 1.1 + (i % 3) * 0.4;
    const duration = 7 + (i % 5) * 1.6;
    const height = 22 + (i % 4) * 12;
    const opacity = 0.25 + (i % 4) * 0.18;
    s.style.left = `${left}%`;
    s.style.height = `${height}%`;
    s.style.opacity = `${opacity}`;
    s.style.animation = `rain-light ${duration}s linear ${delay}s infinite`;
    el.appendChild(s);
  }
}
populateRain(document.getElementById("cover-rain"), 16);
populateRain(document.getElementById("footer-rain"), 14);

// Cursor aura
const aura = document.getElementById("cursor-aura");
if (aura && !matchMedia("(pointer: coarse)").matches) {
  window.addEventListener(
    "pointermove",
    (e) => {
      aura.animate(
        { transform: `translate3d(${e.clientX - 230}px, ${e.clientY - 230}px, 0)` },
        { duration: 900, fill: "forwards", easing: "cubic-bezier(.2,.8,.2,1)" }
      );
    },
    { passive: true }
  );
}

// Populate details
document.getElementById("hero-short-date").textContent = cocktailConfig.shortDate;
document.getElementById("story-date-label").textContent = cocktailConfig.dateLabel;
document.getElementById("venue-name").textContent = cocktailConfig.venue.name;
document.getElementById("venue-address").textContent = cocktailConfig.venue.address;
document.getElementById("venue-hint").textContent = cocktailConfig.venue.hint;
document.getElementById("footer-short-date").textContent = `Cocktail Evening · ${cocktailConfig.shortDate}`;

if (cocktailConfig.venue.mapEmbed) {
  const wrap = document.getElementById("venue-map-wrap");
  const iframe = document.getElementById("venue-map-iframe");
  if (wrap && iframe) {
    iframe.src = cocktailConfig.venue.mapEmbed;
    wrap.hidden = false;
  }
}

if (cocktailConfig.venue.mapsUrl) {
  const link = document.getElementById("maps-link");
  if (link) {
    link.href = cocktailConfig.venue.mapsUrl;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = "Open in Google Maps";
    link.classList.remove("is-disabled");
    link.removeAttribute("aria-disabled");
  }
}

if (cocktailConfig.dateISO) {
  const target = new Date(cocktailConfig.dateISO).getTime();
  const units = {
    days: document.querySelector('[data-unit="days"]'),
    hours: document.querySelector('[data-unit="hours"]'),
    minutes: document.querySelector('[data-unit="minutes"]'),
    seconds: document.querySelector('[data-unit="seconds"]')
  };
  const tick = () => {
    const diff = Math.max(0, target - Date.now());
    if (units.days) units.days.textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    if (units.hours) units.hours.textContent = String(Math.floor(diff / 3600000) % 24).padStart(2, "0");
    if (units.minutes) units.minutes.textContent = String(Math.floor(diff / 60000) % 60).padStart(2, "0");
    if (units.seconds) units.seconds.textContent = String(Math.floor(diff / 1000) % 60).padStart(2, "0");
  };
  tick();
  setInterval(tick, 1000);

  const icsBtn = document.getElementById("ics-btn");
  if (icsBtn) {
    icsBtn.disabled = false;
    icsBtn.textContent = "Add to Calendar";
    icsBtn.addEventListener("click", () => {
      const start = new Date(cocktailConfig.dateISO);
      const end = cocktailConfig.endISO ? new Date(cocktailConfig.endISO) : new Date(start.getTime() + 4 * 3600 * 1000);
      const fmt = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Invite//Cocktail//EN",
        "BEGIN:VEVENT",
        `UID:${Date.now()}@shubham-chhavi-cocktail`,
        `DTSTAMP:${fmt(new Date())}`,
        `DTSTART:${fmt(start)}`,
        `DTEND:${fmt(end)}`,
        `SUMMARY:${cocktailConfig.groom} & ${cocktailConfig.bride} — Cocktail Evening`,
        `LOCATION:${cocktailConfig.venue.name}, ${cocktailConfig.venue.address}`,
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");
      const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = "shubham-chhavi-cocktail.ics";
      a.click();
      URL.revokeObjectURL(url);
    });
  }
}

// Original Gilded Hall Video Flow: cover -> intro.mp4 -> couple.mp4 -> content
const cover = document.getElementById("cover-gate");
const openCoverBtn = document.getElementById("open-cover-btn");
const introVideo = document.getElementById("intro-video");
const coupleVideo = document.getElementById("couple-video");
const videoControls = document.getElementById("video-controls");
const skipBtn = document.getElementById("skip-btn");
const muteBtn = document.getElementById("mute-btn");
const muteIcon = document.getElementById("mute-icon");
const heroOverlay = document.getElementById("hero-overlay");
const rail = document.getElementById("experience-rail");

let stage = "cover";
let muted = false;

function revealContent() {
  stage = "content";
  introVideo?.classList.remove("is-visible");
  coupleVideo?.classList.remove("is-visible");
  if (videoControls) videoControls.hidden = true;
  heroOverlay?.classList.add("is-visible");
  heroOverlay?.querySelectorAll(".reveal").forEach((el) => el.classList.add("reveal-on"));
  document.body.classList.remove("is-locked");
  if (rail) rail.hidden = false;
}

function playCouple() {
  stage = "couple";
  introVideo?.classList.remove("is-visible");
  coupleVideo?.classList.add("is-visible");
  heroOverlay?.classList.add("is-visible");
  heroOverlay?.querySelectorAll(".reveal").forEach((el) => el.classList.add("reveal-on"));
  if (!coupleVideo) return revealContent();
  coupleVideo.currentTime = 0;
  coupleVideo.muted = muted;
  coupleVideo.play().catch(() => {
    coupleVideo.muted = true;
    muted = true;
    if (muteIcon) muteIcon.textContent = "🔇";
    coupleVideo.play().catch(revealContent);
  });
}

function startExperience() {
  if (stage !== "cover") return;
  stage = "intro";
  cover?.classList.add("is-open");
  cover?.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
  if (videoControls) videoControls.hidden = false;
  if (!introVideo) return playCouple();
  introVideo.classList.add("is-visible");
  introVideo.currentTime = 0;
  introVideo.muted = muted;
  introVideo.play().catch(() => {
    introVideo.muted = true;
    muted = true;
    if (muteIcon) muteIcon.textContent = "🔇";
    introVideo.play().catch(revealContent);
  });
}

cover?.addEventListener("click", startExperience);
openCoverBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  startExperience();
});
introVideo?.addEventListener("ended", playCouple);
introVideo?.addEventListener("error", playCouple);
coupleVideo?.addEventListener("ended", revealContent);
coupleVideo?.addEventListener("error", revealContent);

skipBtn?.addEventListener("click", () => {
  if (stage === "intro") {
    introVideo?.pause();
    playCouple();
  } else if (stage === "couple") {
    coupleVideo?.pause();
    revealContent();
  }
});

muteBtn?.addEventListener("click", () => {
  muted = !muted;
  if (introVideo) introVideo.muted = muted;
  if (coupleVideo) coupleVideo.muted = muted;
  if (muteIcon) muteIcon.textContent = muted ? "🔇" : "🔊";
});

// Chapters tabs
const chapterBtns = [...document.querySelectorAll("[data-chapter]")];
const chapterNum = document.getElementById("chapter-num");
const chapterMeta = document.getElementById("chapter-meta");
const chapterName = document.getElementById("chapter-name");
const chapterNote = document.getElementById("chapter-note");
const chapterVenue = document.getElementById("chapter-venue");

chapterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const idx = Number(btn.dataset.chapter);
    const ch = cocktailConfig.chapters[idx];
    if (!ch) return;
    chapterBtns.forEach((b, i) => {
      b.classList.toggle("is-active", i === idx);
      b.setAttribute("aria-selected", i === idx ? "true" : "false");
    });
    if (chapterNum) chapterNum.textContent = `0${idx + 1}`;
    if (chapterMeta) chapterMeta.textContent = ch.meta;
    if (chapterName) chapterName.textContent = ch.name;
    if (chapterNote) chapterNote.textContent = ch.note;
    if (chapterVenue) chapterVenue.textContent = ch.venue;
  });
});

// Experience rail scroll tracking
const railButtons = [...document.querySelectorAll(".experience-rail button")];
const railProgress = document.getElementById("rail-progress");
const railSections = ["story", "celebrations", "venue"];

railButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = document.querySelector(btn.dataset.scroll);
    target?.scrollIntoView({ behavior: "smooth" });
  });
});

function updateRail() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (railProgress) railProgress.style.transform = `scaleY(${max > 0 ? window.scrollY / max : 0})`;
  const threshold = window.innerHeight * 0.42;
  let active = 0;
  railSections.forEach((id, i) => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= threshold) active = i;
  });
  railButtons.forEach((btn, i) => btn.classList.toggle("is-active", i === active));
}
window.addEventListener("scroll", updateRail, { passive: true });
window.addEventListener("resize", updateRail);

// IntersectionObserver for .reveal
const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-on");
        revealObs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));
