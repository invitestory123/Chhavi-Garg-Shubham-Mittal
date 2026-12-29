export const cocktailConfig = {
  coupleFirst: "Shubham Mittal",
  coupleSecond: "Chhavi Garg",
  eventTitle: "Cocktail Evening",
  // Set dateISO (e.g. "2027-02-07T20:00:00+05:30") once confirmed to activate countdown & calendar download.
  dateISO: "",
  endISO: "",
  dateLabel: "Date & Time To Be Announced",
  venueName: "Venue To Be Announced",
  venueAddress: "Location & Google Maps directions will be shared soon.",
  mapsUrl: ""
};

// Golden light rain streaks on the opening cover
const rain = document.getElementById("light-rain");
if (rain) {
  const count = 16;
  for (let i = 0; i < count; i += 1) {
    const streak = document.createElement("span");
    streak.className = "gate__streak";
    streak.style.left = `${(i / count) * 100 + 2.5}%`;
    streak.style.height = `${22 + (i % 4) * 12}%`;
    streak.style.setProperty("--dur", `${7 + (i % 5) * 1.6}s`);
    streak.style.setProperty("--del", `${(i % 6) * 0.9}s`);
    streak.style.setProperty("--op", `${0.25 + (i % 4) * 0.14}`);
    rain.appendChild(streak);
  }
}

// Cursor aura
const aura = document.getElementById("cursor-aura");
if (aura && matchMedia("(pointer: fine)").matches) {
  window.addEventListener("pointermove", (e) => {
    aura.style.left = `${e.clientX}px`;
    aura.style.top = `${e.clientY}px`;
  }, { passive: true });
}

// Populate configured details
document.getElementById("gate-date-label").textContent = cocktailConfig.dateLabel;
document.getElementById("hero-date").textContent = cocktailConfig.dateLabel;
document.getElementById("hero-venue").textContent = cocktailConfig.venueName;
document.getElementById("venue-name").textContent = cocktailConfig.venueName;
document.getElementById("venue-address").textContent = cocktailConfig.venueAddress;
document.getElementById("venue-time").textContent = cocktailConfig.dateLabel;
document.getElementById("footer-date").textContent = `${cocktailConfig.eventTitle} · ${cocktailConfig.dateLabel}`;

// Maps & ICS calendar activation when details are set
const mapsBtn = document.getElementById("maps-btn");
if (cocktailConfig.mapsUrl && mapsBtn) {
  mapsBtn.href = cocktailConfig.mapsUrl;
  mapsBtn.target = "_blank";
  mapsBtn.rel = "noreferrer";
  mapsBtn.textContent = "Open in Google Maps ↗";
  mapsBtn.classList.remove("is-disabled");
  mapsBtn.removeAttribute("aria-disabled");
}

const icsBtn = document.getElementById("ics-btn");
if (cocktailConfig.dateISO && icsBtn) {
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
      `UID:${Date.now()}@shubham-chhavi`,
      `DTSTAMP:${fmt(new Date())}`,
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:${cocktailConfig.coupleFirst} & ${cocktailConfig.coupleSecond} — ${cocktailConfig.eventTitle}`,
      `LOCATION:${cocktailConfig.venueName}, ${cocktailConfig.venueAddress}`,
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

// Countdown timer if dateISO is provided
const countdownNote = document.getElementById("countdown-note");
if (cocktailConfig.dateISO) {
  if (countdownNote) countdownNote.hidden = true;
  const target = new Date(cocktailConfig.dateISO).getTime();
  const units = {
    days: document.querySelector('[data-unit="days"]'),
    hours: document.querySelector('[data-unit="hours"]'),
    minutes: document.querySelector('[data-unit="minutes"]'),
    seconds: document.querySelector('[data-unit="seconds"]')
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
}

// Gate open & music toggle
const gate = document.getElementById("opening-gate");
const openBtn = document.getElementById("open-btn");
const music = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
const musicLabel = document.getElementById("music-label");
let soundOn = true;

function syncMusicUi() {
  musicToggle?.classList.toggle("is-muted", !soundOn);
  if (musicLabel) musicLabel.textContent = soundOn ? "Sound on" : "Sound off";
}

function openInvite() {
  gate?.classList.add("is-hidden");
  document.body.classList.remove("is-locked");
  if (soundOn && music) {
    music.volume = 0.35;
    music.play().catch(() => {});
  }
  syncMusicUi();
}

openBtn?.addEventListener("click", openInvite);
gate?.addEventListener("click", (e) => {
  if (e.target === gate || e.target.closest(".gate__content")) openInvite();
});

musicToggle?.addEventListener("click", () => {
  soundOn = !soundOn;
  if (soundOn) {
    if (music) {
      music.volume = 0.35;
      music.play().catch(() => {});
    }
  } else {
    music?.pause();
  }
  syncMusicUi();
});

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
