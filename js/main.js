/* =========================================================
   iSTEM Academy · main script
   EDIT HERE: contact details, opening hours and social links.
   ========================================================= */
const ACADEMY = {
  name: "iSTEM Academy",
  phone: "+855 71 511 5979",
  telegram: "istemacedemy",            // enrolments arrive in this Telegram chat
  email: "",                           // TODO: your real email. Left empty, the email row is hidden
  hours: "Mon–Sun · 08:00–22:00", hoursKm: "ថ្ងៃច័ន្ទ–ថ្ងៃអាទិត្យ · ម៉ោង ៨:០០–២២:០០",
  facebook: "",                        // TODO: full Facebook page link. Left empty, the icon is hidden
  tiktok: "",                          // TODO: full TikTok profile link. Left empty, the icon is hidden
};


/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const lang = () => document.documentElement.lang === "km" ? "km" : "en";

function showToast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => t.classList.remove("show"), 3500);
}

/* ---------- Contact details ---------- */
function fillContact() {
  $("#tgLink").href = `https://t.me/${ACADEMY.telegram}`;
  $("#tgLink").textContent = `@${ACADEMY.telegram}`;
  $("#phoneLink").href = `tel:${ACADEMY.phone.replace(/\s/g, "")}`;
  $("#phoneLink").textContent = ACADEMY.phone;
  document.querySelectorAll(".footerPhone").forEach(a => { a.href = `tel:${ACADEMY.phone.replace(/\s/g, "")}`; a.textContent = ACADEMY.phone; });
  document.querySelectorAll(".footerTg").forEach(a => { a.href = `https://t.me/${ACADEMY.telegram}`; a.textContent = `@${ACADEMY.telegram}`; });
  $("#tgSocial").href = `https://t.me/${ACADEMY.telegram}`;
  if (ACADEMY.email) { $("#emailLink").href = `mailto:${ACADEMY.email}`; $("#emailLink").textContent = ACADEMY.email; }
  else $("#emailRow").remove();
  [["#fbLink", ACADEMY.facebook], ["#ttLink", ACADEMY.tiktok]].forEach(([sel, url]) => {
    if (url) $(sel).href = url; else $(sel).remove();
  });
}

/* ---------- Opening hours (English / Khmer) ---------- */
function renderHours() {
  document.querySelectorAll("#hoursText, .hoursText").forEach(el => el.textContent = lang() === "km" ? ACADEMY.hoursKm : ACADEMY.hours);
}

/* ---------- Enrolment form → Telegram ---------- */
function setupForm() {
  const form = $("#enrollForm");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const modeText = form.mode.options[form.mode.selectedIndex].dataset.en || form.mode.options[form.mode.selectedIndex].text;
    const whereText = form.where.options[form.where.selectedIndex].dataset.en || form.where.options[form.where.selectedIndex].text;
    const msg =
`Hello ${ACADEMY.name}! I'd like a free trial class.
Student: ${f.student}${f.parent ? `\nParent: ${f.parent}` : ""}
Programme: ${f.programme}
Grade: ${f.grade}
Subject(s): ${f.subject}
Class type: ${modeText} (${whereText})
Contact: ${f.phone}`;
    showToast(lang() === "km" ? "កំពុងបើក Telegram។ ចុច Send ដើម្បីបញ្ចប់។" : "Opening Telegram. Press Send to finish.");
    window.open(`https://t.me/${ACADEMY.telegram}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    form.reset();
  });
}

/* ---------- Mobile menu ---------- */
function setupMenu() {
  const links = $("#navLinks");
  $("#menuBtn").addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));
}

/* ---------- Reveal on scroll ---------- */
function setupReveal() {
  const items = document.querySelectorAll(".reveal:not(.in)");
  // Show everything at once if the browser lacks IntersectionObserver (or ?static is in the URL)
  if (!("IntersectionObserver" in window) || location.search.includes("static")) {
    items.forEach(el => el.classList.add("in"));
    return;
  }
  // Content already on screen appears straight away
  items.forEach(el => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add("in"); });
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal:not(.in)").forEach(el => io.observe(el));
}

/* ---------- Floating booking button ---------- */
function setupFab() {
  const fab = $("#fab"), btn = $("#fabBtn"), menu = $("#fabMenu");
  const tgText = () => lang() === "km" ? "សួស្តី iSTEM Academy! ខ្ញុំចង់កក់ថ្នាក់សាកល្បងឥតគិតថ្លៃ។" : "Hello iSTEM Academy! I'd like to book a free trial class.";
  const setOpen = open => {
    fab.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open);
    menu.setAttribute("aria-hidden", !open);
  };
  const refresh = () => { $("#fabTg").href = `https://t.me/${ACADEMY.telegram}?text=${encodeURIComponent(tgText())}`; };
  $(".fabTgName").textContent = `@${ACADEMY.telegram}`;
  $(".fabPhone").textContent = ACADEMY.phone;
  $("#fabCall").href = `tel:${ACADEMY.phone.replace(/\s/g, "")}`;
  refresh();
  document.addEventListener("langchange", refresh);

  btn.addEventListener("click", e => { e.stopPropagation(); setOpen(!fab.classList.contains("open")); });
  document.addEventListener("click", e => { if (!fab.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setOpen(false)));
  $("#fabForm").addEventListener("click", e => {
    e.preventDefault();
    $("#enrollForm").scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => $("#enrollForm [name=student]").focus({ preventScroll: true }), 600);
  });

  // Hide the button while the booking form itself is on screen
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => { fab.classList.toggle("hide", en.isIntersecting); if (en.isIntersecting) setOpen(false); },
      { threshold: 0.25 }).observe($("#enrollForm"));
  }
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  fillContact();
  renderHours();
  setupForm();
  setupMenu();
  setupI18n(renderHours);
  setupReveal();
  setupFab();
  if (window.lucide) lucide.createIcons();
});
