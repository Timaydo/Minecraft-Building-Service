/* =====================================================================
   profile.js  —  YOUR DATA (bilingual: EN + RU)
   ---------------------------------------------------------------------
   Your name, description, skills, contacts. Text fields have TWO
   versions: English (en) and Russian (ru). The site opens in English;
   a language button (top-right) switches to Russian.

   HOW TO EDIT:
   • Change text inside the quotes. Keep quotes " " and commas.
   • name / skills / contact values stay the same in both languages.
   • about1, about2, lead, stat labels → { en: "...", ru: "..." }.
   ===================================================================== */

const PROFILE = {

  /* ---- YOUR NAME (shows in the heading and footer) ---- */
  name: "T1maydo",

  /* ---- SHORT DESCRIPTION under the hero heading ---- */
  lead: {
    en: "Minecraft building services — spawns, lobbies, arenas and more.",
    ru: "Предлагаю услуги строительства в Minecraft"
  },

  /* ---- TWO PARAGRAPHS in the "About" section ---- */
  about1: {
    en: "I'm a starting builder who loves creating and bringing every detail to the finish. Here you'll find my projects — from early tries to more serious work for servers.",
    ru: "Я начинающий специалист, который любит создавать и доводить дело до конца. Здесь вы увидите мои проекты — от первых проб до более серьёзных работ."
  },
  about2: {
    en: "I'm ready to take on spawns, lobbies, arenas and lore locations, learn and grow. Open to working with server owners and interesting offers.",
    ru: "Готов браться за новые задачи, учиться и развиваться. Открыт к сотрудничеству и интересным предложениям."
  },

  /* ---- SKILLS (a plain list of words — same in both languages) ---- */
  skills: [
    "Axiom",
    "WorldEdit",
    "WorldPainter",
    "VoxelSniper",
    "Arceon",
    "EzEdit"
  ],

  /* ---- STATS (numbers on the right of the About block) ----
     value stays the same; label has { en, ru } */
  stats: [
    { value: "10+",           label: { en: "Finished projects",  ru: "Завершённых проектов" } },
    { value: { en: "1+ year", ru: "1+ год" }, label: { en: "Experience",          ru: "Время опыта" } },
    { value: "100%",          label: { en: "Dedication",          ru: "Отдача делу" } }
  ],

  /* ---- CONTACTS ----
     icon  — emoji icon (any)
     label — caption (Email, Telegram, GitHub…)
     value — what shows on screen
     link  — where the click goes (https://… or mailto:…) */
  contacts: [
    {
      icon: "✉",
      label: "Discord",
      value: "@timaydo",
      link: "discord://-/users/762179412661501982"
    },
    {
      icon: "✈",
      label: "Telegram",
      value: "@timaydo",
      link: "https://t.me/timaydo"
    }
  ]

};
