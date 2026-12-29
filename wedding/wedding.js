export const mainWeddingConfig = {
  groom: "Shubham",
  bride: "Chhavi",
  groomFull: "Shubham Mittal",
  brideFull: "Chhavi Garg",
  groomParents: "",
  brideParents: "",
  hashtag: "#ShubhamWedsChhavi",
  // Set weddingDateISO (e.g. "2027-02-09T19:00:00+05:30") once confirmed.
  dateISO: "",
  endISO: "",
  dateLabel: "Date To Be Announced",
  timeLabel: "Muhurat TBA",
  venue: {
    name: "Venue To Be Announced",
    address: "Wedding venue address & Google Maps directions will be updated shortly.",
    mapsUrl: "",
    mapEmbed: ""
  },
  cocktailCardMeta: "DATE & TIME · TBA",
  cocktailCardVenue: "Venue To Be Announced"
};

// Populate fields
const setText = (id, text) => {
  const el = document.getElementById(id);
  if (el && text !== undefined) el.textContent = text;
};
setText("groom-parents", mainWeddingConfig.groomParents);
setText("bride-parents", mainWeddingConfig.brideParents);
setText("hero-date-label", mainWeddingConfig.dateLabel);
setText("hero-sub-label", `${mainWeddingConfig.timeLabel} · ${mainWeddingConfig.venue.name}`);
setText("event-wedding-date", mainWeddingConfig.dateLabel);
setText("event-wedding-time", `🕒 ${mainWeddingConfig.timeLabel}`);
setText("event-wedding-venue", `📍 ${mainWeddingConfig.venue.name}`);
setText("venue-name", mainWeddingConfig.venue.name);
setText("venue-address", mainWeddingConfig.venue.address);
setText("cocktail-card-meta", mainWeddingConfig.cocktailCardMeta);
setText("cocktail-card-venue", mainWeddingConfig.cocktailCardVenue);

// Marquee track
const marquee = document.getElementById("marquee-track");
if (marquee) {
  const phrase = `${mainWeddingConfig.hashtag} ✦ ${mainWeddingConfig.dateLabel} ✦ `;
  const block = Array(6).fill(phrase).join("");
  marquee.innerHTML = `<span>${block}</span><span>${block}</span>`;
}

// Activate countdown & calendar if dateISO is set
if (mainWeddingConfig.dateISO) {
  const note = document.getElementById("countdown-note");
  if (note) note.hidden = true;
  const target = new Date(mainWeddingConfig.dateISO).getTime();
  const units = {
    days: document.querySelector('[data-wunit="days"]'),
    hours: document.querySelector('[data-wunit="hours"]'),
    minutes: document.querySelector('[data-wunit="minutes"]'),
    seconds: document.querySelector('[data-wunit="seconds"]')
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

  const gcalBtn = document.getElementById("gcal-btn");
  const icsBtn = document.getElementById("ics-btn");
  const start = new Date(mainWeddingConfig.dateISO);
  const end = mainWeddingConfig.endISO
    ? new Date(mainWeddingConfig.endISO)
    : new Date(start.getTime() + 7 * 3600 * 1000);
  const fmt = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

  if (gcalBtn) {
    gcalBtn.href = `https://calendar.google.com/calendar/render?${new URLSearchParams({
      action: "TEMPLATE",
      text: `${mainWeddingConfig.groom} weds ${mainWeddingConfig.bride}`,
      dates: `${fmt(start)}/${fmt(end)}`,
      details: `${mainWeddingConfig.venue.name} — ${mainWeddingConfig.venue.address}. ${mainWeddingConfig.hashtag}`,
      location: `${mainWeddingConfig.venue.name}, ${mainWeddingConfig.venue.address}`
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
        `DESCRIPTION:${mainWeddingConfig.venue.name} — ${mainWeddingConfig.venue.address}`,
        `LOCATION:${mainWeddingConfig.venue.name}, ${mainWeddingConfig.venue.address}`,
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");
      const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = "Shubham-Chhavi-wedding.ics";
      a.click();
      URL.revokeObjectURL(url);
    });
  }
}

if (mainWeddingConfig.venue.mapEmbed) {
  const wrap = document.getElementById("venue-map-wrap");
  const iframe = document.getElementById("venue-map-iframe");
  if (wrap && iframe) {
    iframe.src = mainWeddingConfig.venue.mapEmbed;
    wrap.hidden = false;
  }
}

if (mainWeddingConfig.venue.mapsUrl) {
  const mapsBtn = document.getElementById("maps-btn");
  if (mapsBtn) {
    mapsBtn.href = mainWeddingConfig.venue.mapsUrl;
    mapsBtn.target = "_blank";
    mapsBtn.rel = "noreferrer";
    mapsBtn.textContent = "Get Directions";
    mapsBtn.classList.remove("is-disabled");
    mapsBtn.removeAttribute("aria-disabled");
  }
}

// Falling marigold petals (matching original Rajmahal Petals.tsx)
const petalLayer = document.getElementById("petal-layer");
function spawnPetals(count = 14) {
  if (!petalLayer) return;
  petalLayer.hidden = false;
  for (let i = 0; i < count; i += 1) {
    const wrap = document.createElement("div");
    wrap.className = "petal-wrap";
    wrap.style.left = `${Math.random() * 100}%`;
    const fallDuration = 11 + Math.random() * 10;
    const delay = -(Math.random() * 20);
    wrap.style.animation = `fall ${fallDuration}s linear ${delay}s infinite`;

    const leaf = document.createElement("div");
    leaf.className = "petal-leaf";
    const size = 9 + Math.random() * 10;
    const swayDuration = 2.4 + Math.random() * 2;
    leaf.style.width = `${size}px`;
    leaf.style.height = `${size * 1.35}px`;
    leaf.style.background = Math.random() > 0.5
      ? "linear-gradient(160deg,#f7b733,#e06a1b 70%)"
      : "linear-gradient(160deg,#ffd166,#d9822b 70%)";
    leaf.style.animation = `sway ${swayDuration}s ease-in-out infinite alternate`;

    wrap.appendChild(leaf);
    petalLayer.appendChild(wrap);
  }
}

// Split Curtain Opening
const gate = document.getElementById("intro-gate");
const openBtn = document.getElementById("open-gate-btn");
const pageScale = document.getElementById("page-scale");

function openInvitation() {
  if (!gate || gate.classList.contains("is-opening")) return;
  gate.classList.add("is-opening");
  pageScale?.classList.add("is-open");
  document.body.classList.remove("is-locked");
  spawnPetals(14);
  window.setTimeout(() => {
    gate.classList.add("is-gone");
  }, 1850);
}
openBtn?.addEventListener("click", openInvitation);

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
    if (i === activeIndex) card.classList.add("is-active");
    else if (i < activeIndex) card.classList.add("is-left");
    else card.classList.add("is-right");
  });
  dots.forEach((dot, i) => dot.classList.toggle("is-active", i === activeIndex));
}

cards.forEach((card, i) => {
  card.addEventListener("click", () => {
    if (i !== activeIndex) {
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
    if (Math.abs(dx) > 40) renderDeck(activeIndex + (dx < 0 ? 1 : -1));
  }, { passive: true });
}
renderDeck(0);

// Scroll reveal
const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));
