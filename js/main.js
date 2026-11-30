/* =========================================================
   Petit Génie Academy · main script
   EDIT HERE: contact details, social links and tutors.
   ========================================================= */
const ACADEMY = {
  phone: "+855 00 000 000",            // TODO: your phone number
  telegram: "petitgenieacademy",       // TODO: your Telegram username (without @)
  email: "hello@petitgenie.academy",   // TODO: your email
  address: "Phnom Penh, Cambodia",     // TODO: street address
  hours: "Mon–Sat · 08:00–19:00",      // TODO: opening hours
  facebook: "https://facebook.com/",   // TODO: Facebook page link
  tiktok: "https://tiktok.com/",       // TODO: TikTok link
};

// Price per hour by grade (US$)
const PRICES = [
  { from: 1, to: 4, price: 7 },
  { from: 5, to: 7, price: 8 },
  { from: 8, to: 12, price: 10 },
];

// TODO: replace with your real tutors. Put photos in assets/tutors/ and set `photo`.
const TUTORS = [
  { name: "Tutor name", role: { en: "Robotics Lead", km: "គ្រូរ៉ូបូទិក" }, bio: { en: "Arduino, STM32 and ESP32 projects.", km: "គម្រោង Arduino, STM32 និង ESP32។" }, tags: ["Arduino", "STM32", "ESP32"], photo: "" },
  { name: "Tutor name", role: { en: "Cambridge & IGCSE", km: "កម្មវិធី Cambridge និង IGCSE" }, bio: { en: "Maths and science from Primary to A-Level.", km: "គណិតវិទ្យា និងវិទ្យាសាស្ត្រ ពីបឋមសិក្សាដល់ A-Level។" }, tags: ["IGCSE", "A-Level", "IB"], photo: "" },
  { name: "Tutor name", role: { en: "Math Olympiad Coach", km: "គ្រូបង្វឹកអូឡាំព្យាដគណិតវិទ្យា" }, bio: { en: "Competition problem-solving and logic.", km: "ការដោះស្រាយលំហាត់ប្រកួតប្រជែង និងតក្កវិជ្ជា។" }, tags: ["Olympiad", "AP"], photo: "" },
  { name: "Tutor name", role: { en: "Chess Coach", km: "គ្រូបង្វឹកអុកចត្រង្គ" }, bio: { en: "Online group classes for all levels.", km: "ថ្នាក់ក្រុមតាមអនឡាញ សម្រាប់គ្រប់កម្រិត។" }, tags: ["Chess", "Online"], photo: "" },
];

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const lang = () => document.documentElement.lang === "km" ? "km" : "en";

function priceForGrade(g) {
  const n = parseInt(String(g).replace(/\D/g, ""), 10);
  const row = PRICES.find(p => n >= p.from && n <= p.to);
  return row ? row.price : null;
}

function showToast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => t.classList.remove("show"), 3500);
}

/* ---------- Contact details ---------- */
function fillContact() {
  const tg = `https://t.me/${ACADEMY.telegram}`;
  $("#tgLink").href = tg;
  $("#tgLink").textContent = `@${ACADEMY.telegram}`;
  $("#phoneLink").href = `tel:${ACADEMY.phone.replace(/\s/g, "")}`;
  $("#phoneLink").textContent = ACADEMY.phone;
  $("#emailLink").href = `mailto:${ACADEMY.email}`;
  $("#emailLink").textContent = ACADEMY.email;
  $("#addressText").textContent = ACADEMY.address;
  $("#hoursText").textContent = ACADEMY.hours;
  $("#fbLink").href = ACADEMY.facebook;
  $("#ttLink").href = ACADEMY.tiktok;
}

/* ---------- Tutors ---------- */
function renderTutors() {
  const L = lang();
  $("#tutorGrid").innerHTML = TUTORS.map(t => {
    const initials = t.name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
    const avatar = t.photo ? `<img src="${t.photo}" alt="${t.name}" loading="lazy">` : initials;
    return `<article class="glass tutor reveal in">
      <div class="avatar">${avatar}</div>
      <h4>${t.name}</h4>
      <p class="role">${t.role[L] || t.role.en}</p>
      <p>${t.bio[L] || t.bio.en}</p>
      <ul class="tags">${t.tags.map(x => `<li>${x}</li>`).join("")}</ul>
    </article>`;
  }).join("");
}

/* ---------- Enrollment form → Telegram ---------- */
function setupForm() {
  const form = $("#enrollForm");
  const est = $("#priceEstimate");
  const update = () => {
    const p = priceForGrade(form.grade.value);
    est.textContent = p ? (lang() === "km" ? `តម្លៃ៖ $${p} ក្នុងមួយម៉ោង` : `Price: $${p} per hour`) : "";
  };
  form.grade.addEventListener("change", update);
  document.addEventListener("langchange", update);

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const p = priceForGrade(f.grade);
    const msg =
`Hello Petit Génie Academy! I'd like a trial class.
Parent: ${f.parent}
Student: ${f.student} (${f.grade})
Subject: ${f.subject}
Class type: ${f.mode}
Contact: ${f.phone}${p ? `\nPrice: $${p}/hour` : ""}`;
    try { await navigator.clipboard.writeText(msg); } catch (_) { /* clipboard not available */ }
    showToast(lang() === "km" ? "បានចម្លងសារ! សូមបិទភ្ជាប់ក្នុង Telegram។" : "Message copied! Paste it in Telegram.");
    window.open(`https://t.me/${ACADEMY.telegram}`, "_blank", "noopener");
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
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal:not(.in)").forEach(el => io.observe(el));
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  fillContact();
  renderTutors();
  setupForm();
  setupMenu();
  setupI18n(renderTutors);
  setupReveal();
  if (window.lucide) lucide.createIcons();
});
