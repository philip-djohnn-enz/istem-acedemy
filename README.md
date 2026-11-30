# Petit Génie Academy · website

*Apprendre · Créer · Réussir* (Learn · Build · Succeed)

A one-page, glass-style website for a Phnom Penh academy teaching robotics (Arduino, STM32, ESP32), Cambridge / IB / AP / IGCSE, the national K-12 curriculum, Math Olympiad, science and online chess.

## Open it
Double-click `index.html`. No build step and no install needed.

## Edit your details
Open `js/main.js` and change the top of the file:
- `ACADEMY`: phone, Telegram username, email, address, hours, Facebook and TikTok links
- `PRICES`: price per hour by grade (G1–4 $7, G5–7 $8, G8–12 $10)
- `TUTORS`: names, roles, bios and photos (put photos in `assets/tutors/`)

Khmer translations are in `js/i18n.js`. Please have a native speaker check them.

## Files
```
index.html        page content (English)
css/style.css     glass UI theme
js/main.js        contact details, prices, tutors, form
js/i18n.js        English / Khmer switch
assets/logo.svg   logo
```

## Open-source and free resources used
- [Lucide](https://lucide.dev) icons (ISC licence)
- [Google Fonts](https://fonts.google.com): Playfair Display, Plus Jakarta Sans, Kantumruy Pro (SIL Open Font Licence)
- Photos from [Unsplash](https://unsplash.com/license) (free to use). Replace them with photos of your own classes when you have them.

## Publish
Any static host works: GitHub Pages, Netlify or Cloudflare Pages. Upload the folder as it is.
