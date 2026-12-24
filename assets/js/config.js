/* =========================================================
   iNESTA landing page – SETTINGS
   Change the values below, save, and the whole page updates.
   (Everything here is DEMO data – replace with your real details.)
   ========================================================= */
window.INESTA_CONFIG = {
  company:   "Anaxistech",
  website:   "https://anaxistech.com/",
  websiteLabel: "anaxistech.com",

  // ---- Contact details (DEMO – replace) ----
  email:     "info@anaxistech.com",
  phone:     "+91 90231 48808",          // shown on the page
  phoneRaw:  "+919023148808",            // used for the tap-to-call link
  whatsapp:  "919023148808",             // country code + number, no "+" or spaces

  // Pre-filled WhatsApp message
  whatsappMessage: "Hi Anaxistech, I would like to know more about the iNESTA app.",

  // ---- App store links (paste your real links) ----
  playStore: "#",   // e.g. https://play.google.com/store/apps/details?id=com.anaxistech.inesta
  appStore:  "#",   // e.g. https://apps.apple.com/app/idXXXXXXXXXX

  // ---- Social media (DEMO – replace with your pages) ----
  social: {
    instagram: "https://www.instagram.com/anaxistech",
    facebook:  "https://www.facebook.com/",
    linkedin:  "https://www.linkedin.com/company/anaxistech/",
    x:         "https://x.com/",
    youtube:   "https://www.youtube.com/"
  },

  // ---- Legal pages ----
  privacy: "#",     // e.g. https://anaxistech.com/privacy
  terms:   "#",     // e.g. https://anaxistech.com/terms

  // ---- Contact form ----
  // Leave empty "" to open the visitor's email app (works without a server).
  // Or paste a Formspree / Getform / your own endpoint to receive messages directly,
  // e.g. "https://formspree.io/f/xxxxxxx"
  formEndpoint: ""
};
