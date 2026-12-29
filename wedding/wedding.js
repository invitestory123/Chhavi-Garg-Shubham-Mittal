export const mainWeddingConfig = {
  groom: "Shubham Mittal",
  bride: "Chhavi Garg",
  groomParents: "",
  brideParents: "",
  hashtag: "#ShubhamWedsChhavi",
  // Set weddingDateISO (e.g. "2027-02-09T19:00:00+05:30") once confirmed.
  weddingDateISO: "",
  weddingEndISO: "",
  weddingDateLabel: "Wedding Date & Muhurat · To Be Announced",
  venueName: "Venue To Be Announced",
  venueAddress: "Wedding venue address and Google Maps directions will be updated shortly.",
  mapsUrl: "",
  cocktailCardMeta: "DATE & TIME · TO BE ANNOUNCED",
  cocktailCardVenue: "Venue To Be Announced"
};

// Populate configurable fields
const setText = (id, value) => {
  const el = document.getElementById(id);
  if (el && value !== undefined) el.textContent = value;
};
setText("groom-parents", mainWeddingConfig.groomParents);
setText("bride-parents", mainWeddingConfig.brideParents);
setText("wedding-date-pill", mainWeddingConfig.weddingDateLabel);
setText("wedding-venue-name", mainWeddingConfig.venueName);
setText("wedding-venue-address", mainWeddingConfig.venueAddress);
setText("wedding-venue-timing", mainWeddingConfig.weddingDateLabel);
setText("cocktail-card-meta", mainWeddingConfig.cocktailCardMeta);
setText("cocktail-card-venue", mainWeddingConfig.cocktailCardVenue);

// Activate countdown & calendar buttons if weddingDateISO is provided
if (mainWeddingConfig.weddingDateISO) {
  const countdownEl = document.getElementById("wedding-countdown");
  if (countdownEl) countdownEl.hidden = false;
  const target = new Date(mainWeddingConfig.weddingDateISO).getTime();
  const units = {
    days: document.querySelector('[data-wunit="days"]'),
    hours: document.querySelector('[data-wunit="hours"]'),
    minutes: document.querySelector('[data-wunit="minutes"]'),
    seconds: document.querySelector('[data-wunit="seconds"]')
  };
  const tick = () => {
    const diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    if (units.days) units.days.textContent = String(d).padStart(2, "0");
    if (units.hours) units.hours.textContent = String(h).padStart(2, "0");
    if (units.minutes) units.minutes.textContent = String(m).padStart(2, "0");
    if (units.seconds) units.seconds.textContent = String(s).padStart(2, "0");
  };
  tick();
  setInterval(tick, 1000);

  const gcalBtn = document.getElementById("wedding-gcal-btn");
  const icsBtn = document.getElementById("wedding-ics-btn");
  const start = new Date(mainWeddingConfig.weddingDateISO);
  const end = mainWeddingConfig.weddingEndISO
    ? new Date(mainWeddingConfig.weddingEndISO)
    : new Date(start.getTime() + 6 * 3600 * 1000);
  const fmt = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

  if (gcalBtn) {
    gcalBtn.href = `https://calendar.google.com/calendar/render?${new URLSearchParams({
      action: "TEMPLATE",
      text: `${mainWeddingConfig.groom} weds ${mainWeddingConfig.bride}`,
      dates: `${fmt(start)}/${fmt(end)}`,
      details: `${mainWeddingConfig.venueName} — ${mainWeddingConfig.venueAddress}`,
      location: `${mainWeddingConfig.venueName}, ${mainWeddingConfig.venueAddress}`
    }).toString()}`;
    gcalBtn.target = "_blank";
    gcalBtn.rel = "noreferrer";
    gcalBtn.classList.remove("is-disabled");
    gcalBtn.removeAttribute("aria-disabled");
  }
  if (icsBtn) {
    icsBtn.disabled = false;
    icsBtn.addEventListener("click", () => {
      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Invite//Wedding//EN",
        "BEGIN:VEVENT",
        `UID:${Date.now()}@shubham-chhavi-wedding`,
        `DTSTAMP:${fmt(new Date())}`,
        `DTSTART:${fmt(start)}`,
        `DTEND:${fmt(end)}`,
        `SUMMARY:${mainWeddingConfig.groom} weds ${mainWeddingConfig.bride}`,
        `LOCATION:${mainWeddingConfig.venueName}, ${mainWeddingConfig.venueAddress}`,
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");
      const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = "shubham-chhavi-wedding.ics";
      a.click();
      URL.revokeObjectURL(url);
    });
  }
}

if (mainWeddingConfig.mapsUrl) {
  const mapsBtn = document.getElementById("wedding-maps-btn");
  if (mapsBtn) {
    mapsBtn.href = mainWeddingConfig.mapsUrl;
    mapsBtn.target = "_blank";
    mapsBtn.rel = "noreferrer";
    mapsBtn.textContent = "Get Directions ↗";
    mapsBtn.classList.remove("is-disabled");
    mapsBtn.removeAttribute("aria-disabled");
  }
}

// Split Curtain Opening & Music
const curtain = document.getElementById("curtain-gate");
const openBtn = document.getElementById("open-curtain");
const music = document.getElementById("wedding-music");
const soundToggle = document.getElementById("sound-toggle");
const soundLabel = document.getElementById("sound-label");
let soundOn = true;

function updateSoundUi() {
  soundToggle?.classList.toggle("is-muted", !soundOn);
  if (soundLabel) soundLabel.textContent = soundOn ? "Sound on" : "Sound off";
}

function openCurtain() {
  if (!curtain || curtain.classList.contains("is-opening")) return;
  curtain.classList.add("is-opening");
  document.body.classList.remove("is-locked");
  if (soundOn && music) {
    music.volume = 0.35;
    music.play().catch(() => {});
  }
  updateSoundUi();
  window.setTimeout(() => {
    curtain.classList.add("is-gone");
  }, 1650);
}

openBtn?.addEventListener("click", openCurtain);
curtain?.addEventListener("click", openCurtain);

soundToggle?.addEventListener("click", () => {
  soundOn = !soundOn;
  if (soundOn) {
    if (music) {
      music.volume = 0.35;
      music.play().catch(() => {});
    }
  } else {
    music?.pause();
  }
  updateSoundUi();
});

// Selectable Wedding Festivities Carousel
const cards = [...document.querySelectorAll(".fn-card")];
const dots = [...document.querySelectorAll("[data-dot]")];
const stage = document.getElementById("deck-stage");
const prevBtn = document.getElementById("deck-prev");
const nextBtn = document.getElementById("deck-next");
let activeIndex = 0;

function renderDeck(idx) {
  if (!cards.length) return;
  activeIndex = (idx + cards.length) % cards.length;
  cards.forEach((card, i) => {
    card.classList.remove("is-active", "is-left", "is-right");
    if (i === activeIndex) {
      card.classList.add("is-active");
    } else if (i < activeIndex) {
      card.classList.add("is-left");
    } else {
      card.classList.add("is-right");
    }
  });
  dots.forEach((dot, i) => dot.classList.toggle("is-active", i === activeIndex));
}

cards.forEach((card, i) => {
  card.addEventListener("click", (e) => {
    const ctaClicked = Boolean(e.target.closest(".fn-card__cta"));
    if (i !== activeIndex && !ctaClicked) {
      renderDeck(i);
      return;
    }
    const href = card.dataset.href;
    if (href) window.location.href = href;
  });
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const href = card.dataset.href;
      if (href) window.location.href = href;
    } else if (e.key === "ArrowRight") {
      renderDeck(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      renderDeck(activeIndex - 1);
    }
  });
});

dots.forEach((dot) => {
  dot.addEventListener("click", () => renderDeck(Number(dot.dataset.dot)));
});
prevBtn?.addEventListener("click", () => renderDeck(activeIndex - 1));
nextBtn?.addEventListener("click", () => renderDeck(activeIndex + 1));

// Touch swipe support on the deck
if (stage) {
  let startX = 0;
  let dragging = false;
  stage.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    dragging = true;
  }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (!dragging) return;
    dragging = false;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) {
      renderDeck(activeIndex + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });
}

renderDeck(0);

// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
