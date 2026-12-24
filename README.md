# iNESTA – Landing Page

Clean, responsive, animated landing page for the **iNESTA** app (by Anaxistech).
Pure HTML + CSS + JS – no build step, no frameworks. Just upload the folder.

## 1. Open it
Double-click `index.html` (works offline) or upload the whole folder to any hosting
(cPanel, Netlify, Vercel, GitHub Pages, your own server).

## 2. Change your details (one place)
Open `assets/js/config.js` and edit:
- `email`, `phone`, `phoneRaw`, `whatsapp`  → your real contact details (current ones are DEMO)
- `playStore`, `appStore`                   → your real app links
- `social`                                  → Instagram / Facebook / LinkedIn / X / YouTube pages
- `privacy`, `terms`                        → your policy page links
- `formEndpoint`                            → optional (see below)

The whole page (buttons, links, footer, WhatsApp button) updates automatically.

## 3. Contact form
- Leave `formEndpoint` empty: the form opens the visitor's email app with the message filled in.
- To receive messages directly in your inbox, create a free form at Formspree / Getform and paste the URL
  in `formEndpoint` (example: `https://formspree.io/f/xxxxxxx`).

## 4. Before going live
- In `index.html` change the two `og:image` / `twitter:image` lines to the full URL,
  e.g. `https://yourdomain.com/assets/img/og-image.jpg` (needed for WhatsApp / social previews).
- Replace the Google Play / App Store buttons with the official badges if you want
  (Google and Apple provide them in their brand-guideline pages).
- Add your real Privacy Policy and Terms links in `config.js`.

## Folder structure
```
index.html
assets/
  css/style.css          – all styles (colours are CSS variables at the top)
  js/config.js           – YOUR SETTINGS
  js/main.js             – animations, menu, gallery, form
  fonts/                 – Poppins (self-hosted)
  img/
    logo.png, logo-white.png      – iNESTA logo (transparent)
    favicon.*, apple-touch-icon.png, icon-192.png, app-icon-512.png
    hero-bg.jpg                   – hero background image (replace with your own photo, 2400x1350 works best)
    og-image.jpg                  – social share image (1200x630)
    screens/screen-*.webp         – your app screenshots (shown in the hero and in "How it works")
```

## Colours (edit in style.css → :root)
Orange `#E8861F` · Peach `#FFF3E8` · Cream `#FBF8F5` · Ink `#181922`

Replace a screenshot later: save the new screenshot as a webp (640 px wide, same name) and overwrite
the file in `assets/img/screens/`. The hero phone changes screens automatically; the list of screens is
in `assets/js/main.js` (search for `slides`).

## Icons
UI icons: Lucide (ISC licence, lucide.dev). Brand icons (Instagram, Facebook, LinkedIn, X, YouTube,
WhatsApp, Google Play, Apple): Font Awesome Free (CC BY 4.0, fontawesome.com). They are bundled inside
`index.html`, so the page works offline.

## Hero background
The hero uses `assets/img/hero-bg.jpg`. To use a real photo (for example a family at home with a phone),
just overwrite that file with your image (dark photos look best; text sits on the left).
The rotating headline words are in `assets/js/main.js` (search for `words`).
