/* =====================================================================
   texts.js  —  ALL SITE TEXTS (bilingual: EN + RU)
   ---------------------------------------------------------------------
   This file holds every static label on the site (headings, buttons,
   menu, footer). Each text has TWO versions: English (en) and Russian (ru).

   The site opens in English by default. A language button in the top-right
   corner switches to Russian and back. The choice is remembered.

   HOW TO EDIT:
   • Change the text inside the quotes.
   • Keep the quotes " " and the comma at the end of the line.
   • Special symbols (used as-is, without quotes around them):
        {name}  → your name from profile.js is inserted here
        {heart} → the heart symbol ♥
   • If you do not need a field, just leave it — nothing breaks.
   ===================================================================== */

const TEXTS = {

  /* ---- BROWSER TAB TITLE (what shows on the browser tab) ---- */
  // {name} = your name from profile.js
  browserTitle: {
    en: "{name} — portfolio",
    ru: "{name} — портфолио"
  },

  /* ---- HEADER LOGO (top left) ----
     logoBold  — bold (dark) part
     logoLight — light (accent) part */
  logoBold:  { en: "Minecraft building ", ru: "Minecraft building " },
  logoLight: { en: "service",             ru: "service" },

  /* ---- HEADER MENU (navigation links) ---- */
  navAbout:   { en: "About",    ru: "Обо мне" },
  navWorks:   { en: "Work",     ru: "Работы" },
  navContact: { en: "Contact",  ru: "Контакты" },

  /* ---- HERO (top of the page) ----
     heroTag      — small label with a dot, top of hero
     heroHeading  — big heading. {name} = your name. <br> = line break.
     heroLead     — paragraph under the heading.
                    Leave empty ("") to use the text from profile.js (lead).
     heroBtnPrimary   — main button text
     heroBtnSecondary — second button text */
  heroTag:          { en: "Open to new projects",                ru: "Открыт к новым проектам" },
  heroHeading:      { en: "Hi, I'm {name}<br>I build for Minecraft servers",
                       ru: "Привет, я {name}<br>создаю интересные проекты" },
  heroLead:         { en: "", ru: "" },
  heroBtnPrimary:   { en: "View my work →", ru: "Смотреть работы →" },
  heroBtnSecondary: { en: "Get in touch",   ru: "Связаться" },

  /* ---- "ABOUT" SECTION ---- */
  aboutTitle: { en: "About me",                              ru: "Обо мне" },
  aboutSub:   { en: "A bit about my experience and tools",   ru: "Немного о моём опыте и навыках" },

  /* ---- "WORK" SECTION ---- */
  worksTitle: { en: "Some of my work",                              ru: "Мои некоторые работы" },
  worksSub:   { en: "Click any project to see the details",         ru: "Нажмите на любую работу, чтобы увидеть подробности" },

  /* ---- "CONTACT" SECTION ---- */
  contactTitle: { en: "Get in touch",                          ru: "Связаться со мной" },
  contactSub:   { en: "Message me anytime — I reply fast",     ru: "Пишите в любое время — отвечаю быстро" },

  /* ---- FOOTER (bottom of the page) ----
     {heart} = the heart symbol ♥ */
  footerText: { en: "made with {heart}",    ru: "сделано с {heart}" },

  /* ---- PROJECT MODAL (the popup when you click a project) ----
     closeAria / prevAria / nextAria — tooltips for screen readers
     openLink — text of the "Open project" button (shows if the project has a link) */
  closeAria: { en: "Close",      ru: "Закрыть" },
  prevAria:  { en: "Previous",   ru: "Назад" },
  nextAria:  { en: "Next",       ru: "Вперёд" },
  openLink:  { en: "Open project →", ru: "Открыть проект →" },

  /* ---- FILTER BAR & PROJECT CARD ----
     The "All work" filter button was removed by default. Strings are kept
     in case you turn category filters back on later. */
  filterAll:     { en: "All work", ru: "Все работы" },
  emptyState:    {
    en:  "No work in this category yet.<br>Add a project in <b>projects.js</b>.",
    ru:  "Пока нет работ в этой категории.<br>Добавьте проект в файл <b>projects.js</b>."
  },
  untitled:      { en: "Untitled",         ru: "Без названия" },
  detailsLink:   { en: "Details →",        ru: "Подробнее →" },
  screenshotAlt: { en: "Screenshot {n}",   ru: "Скриншот {n}" }

};
