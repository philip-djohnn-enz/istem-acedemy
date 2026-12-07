/* =========================================================
   iSTEM Academy · main script
   EDIT HERE: contact details, prices and social links.
   ========================================================= */
const ACADEMY = {
  name: "iSTEM Academy",
  phone: "+855 71 511 5979",
  telegram: "istemacedemy",            // enrolments arrive in this Telegram chat
  email: "hello@istem.academy",        // TODO: your email
  address: "Phnom Penh, Cambodia",     // TODO: street address
  hours: "Mon–Sun · 08:00–22:00", hoursKm: "ច័ន្ទ–អាទិត្យ · 08:00–22:00",
  facebook: "https://facebook.com/",   // TODO: Facebook page link
  tiktok: "https://tiktok.com/",       // TODO: TikTok link
};

// Price in US$ per hour, per subject, for private 1-to-1 and group classes
const PRICES = [
  { programmes: ["IGCSE", "GCSE", "O Level"], private: 15, group: 30 },
  { programmes: ["AS Level"],                 private: 17, group: 35 },
  { programmes: ["A Level"],                  private: 18, group: 40 },
  { programmes: ["AP"],                       private: 18, group: 40 },
  { programmes: ["IB"],                       private: 20, group: 42 },
];
const priceFor = p => PRICES.find(r => r.programmes.includes(p));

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
  $("#emailLink").href = `mailto:${ACADEMY.email}`;
  $("#emailLink").textContent = ACADEMY.email;
  $("#addressText").textContent = ACADEMY.address;
  $("#fbLink").href = ACADEMY.facebook;
  $("#ttLink").href = ACADEMY.tiktok;
}

/* ---------- Prices ---------- */
function renderPrices() {
  const per = lang() === "km" ? "/ម៉ោង" : "/hr";
  document.querySelectorAll("#hoursText, .hoursText").forEach(el => el.textContent = lang() === "km" ? ACADEMY.hoursKm : ACADEMY.hours);
  $("#priceRows").innerHTML = PRICES.map(r => `<div class="pt-row">
      <span class="pt-prog">${r.programmes.map(p => `<b>${p}</b>`).join("")}</span>
      <span class="pt-price">$${r.private}<small>${per}</small></span>
      <span class="pt-price">$${r.group}<small>${per}</small></span>
    </div>`).join("");
}

/* ---------- Enrolment form → Telegram ---------- */
function setupForm() {
  const form = $("#enrollForm");
  const est = $("#priceEstimate");
  const update = () => {
    const r = priceFor(form.programme.value);
    if (!r) { est.textContent = ""; return; }
    const v = r[form.mode.value] ?? r.private;
    est.textContent = lang() === "km" ? `តម្លៃ៖ $${v} ក្នុងមួយម៉ោង ក្នុងមួយមុខវិជ្ជា · ថ្នាក់សាកល្បងដំបូងឥតគិតថ្លៃ` : `Price: $${v} per hour, per subject · first trial class free`;
  };
  form.programme.addEventListener("change", update);
  form.mode.addEventListener("change", update);
  document.addEventListener("langchange", update);

  form.addEventListener("submit", e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const r = priceFor(f.programme);
    const modeText = form.mode.options[form.mode.selectedIndex].dataset.en || form.mode.options[form.mode.selectedIndex].text;
    const whereText = form.where.options[form.where.selectedIndex].dataset.en || form.where.options[form.where.selectedIndex].text;
    const msg =
`Hello ${ACADEMY.name}! I'd like a free trial class.
Student: ${f.student}${f.parent ? `\nParent: ${f.parent}` : ""}
Programme: ${f.programme}
Grade: ${f.grade}
Subject(s): ${f.subject}
Class type: ${modeText} (${whereText})${r ? `\nPrice: $${r[f.mode] ?? r.private}/hour per subject` : ""}
Contact: ${f.phone}`;
    showToast(lang() === "km" ? "កំពុងបើក Telegram។ ចុច Send ដើម្បីបញ្ចប់។" : "Opening Telegram. Press Send to finish.");
    window.open(`https://t.me/${ACADEMY.telegram}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    form.reset();
    update();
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

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  fillContact();
  renderPrices();
  setupForm();
  setupMenu();
  setupI18n(renderPrices);
  setupReveal();
  if (window.lucide) lucide.createIcons();
});
