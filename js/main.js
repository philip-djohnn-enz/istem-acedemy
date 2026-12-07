/* =========================================================
   iSTEM Academy · main script
   EDIT HERE: contact details, price, social links and tutors.
   ========================================================= */
const ACADEMY = {
  name: "iSTEM Academy",
  phone: "+855 67 677 769",
  telegram: "philip_3303",             // enrolments arrive in this Telegram chat
  email: "hello@istem.academy",        // TODO: your email
  address: "Phnom Penh, Cambodia",     // TODO: street address
  hours: "Mon–Sat · 08:00–19:00",      // TODO: opening hours
  facebook: "https://facebook.com/",   // TODO: Facebook page link
  tiktok: "https://tiktok.com/",       // TODO: TikTok link
};

// Price in US$ per hour, per subject: [group class, private 1-to-1]
const PRICES = [
  { programmes: ["IGCSE", "GCSE", "O Level"], group: 15, private: 30 },
  { programmes: ["AS Level"],                 group: 18, private: 35 },
  { programmes: ["A Level"],                  group: 22, private: 40 },
  { programmes: ["AP"],                       group: 22, private: 40 },
  { programmes: ["IB"],                       group: 25, private: 48 },
];
const priceFor = p => PRICES.find(r => r.programmes.includes(p));

// TODO: replace with your real tutors. Put photos in assets/tutors/ and set `photo`.
const TUTORS = [
  { name: "Tutor name", role: { en: "Mathematics", km: "គណិតវិទ្យា" }, bio: { en: "IGCSE, A Level, IB and AP Maths.", km: "គណិតវិទ្យា IGCSE, A Level, IB និង AP។" }, tags: ["IGCSE", "A Level", "IB", "AP"], photo: "" },
  { name: "Tutor name", role: { en: "Physics", km: "រូបវិទ្យា" }, bio: { en: "GCSE, O Level and A Level Physics.", km: "រូបវិទ្យា GCSE, O Level និង A Level។" }, tags: ["GCSE", "O Level", "A Level"], photo: "" },
  { name: "Tutor name", role: { en: "Chemistry", km: "គីមីវិទ្យា" }, bio: { en: "IGCSE, AS and A Level Chemistry.", km: "គីមីវិទ្យា IGCSE, AS និង A Level។" }, tags: ["IGCSE", "AS", "A Level"], photo: "" },
  { name: "Tutor name", role: { en: "Biology", km: "ជីវវិទ្យា" }, bio: { en: "IGCSE, IB and AP Biology.", km: "ជីវវិទ្យា IGCSE, IB និង AP។" }, tags: ["IGCSE", "IB", "AP"], photo: "" },
];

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
  $("#emailLink").href = `mailto:${ACADEMY.email}`;
  $("#emailLink").textContent = ACADEMY.email;
  $("#addressText").textContent = ACADEMY.address;
  $("#hoursText").textContent = ACADEMY.hours;
  $("#fbLink").href = ACADEMY.facebook;
  $("#ttLink").href = ACADEMY.tiktok;
}

/* ---------- Prices ---------- */
function renderPrices() {
  const per = lang() === "km" ? "/ម៉ោង" : "/hr";
  $("#priceRows").innerHTML = PRICES.map(r => `<div class="pt-row">
      <span class="pt-prog">${r.programmes.map(p => `<b>${p}</b>`).join("")}</span>
      <span class="pt-price">$${r.group}<small>${per}</small></span>
      <span class="pt-price">$${r.private}<small>${per}</small></span>
    </div>`).join("");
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

/* ---------- Enrolment form → Telegram ---------- */
function setupForm() {
  const form = $("#enrollForm");
  const est = $("#priceEstimate");
  const update = () => {
    const r = priceFor(form.programme.value);
    if (!r) { est.textContent = ""; return; }
    const v = r[form.mode.value] ?? r.group;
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
Class type: ${modeText} (${whereText})${r ? `\nPrice: $${r[f.mode] ?? r.group}/hour per subject` : ""}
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
  renderTutors();
  setupForm();
  setupMenu();
  setupI18n(() => { renderPrices(); renderTutors(); });
  setupReveal();
  if (window.lucide) lucide.createIcons();
});
