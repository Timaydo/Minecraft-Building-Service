/* =====================================================================
   projects.js  —  YOUR WORK (bilingual: EN + RU)
   ---------------------------------------------------------------------
   List of your projects. Each text field (title, description,
   fullDescription) has TWO versions: English (en) and Russian (ru).
   tags stay the same in both languages (they're also used as filter keys).
   image / image2 / link are file paths / URLs — same for both languages.

   HOW TO ADD A PROJECT:
   1. Put the screenshot in the images/ folder (next to this file).
   2. Copy one { ... } block, including the trailing comma.
   3. Paste it into the list, change the text and the image paths.

   Fields:
     title           — project name        { en, ru }
     tags            — categories (array). The filter uses these words.
     description     — short text (1–2 sentences, shown on the card)  { en, ru }
     fullDescription — long text (shown in the popup)                 { en, ru }
     image           — path to the FIRST screenshot, e.g. "images/spawn.jpg"
     image2          — path to the SECOND screenshot (optional).
                       If empty: "" — there's one screenshot, no gallery.
     link            — link to the project (site, GitHub…). "" if none.
   ===================================================================== */

const PROJECTS = [

  {
    title: {
      en: "Winter anarchy spawn",
      ru: "Зимний спавн для анархии"
    },
    tags: ["Spawns", "Анархия"],
    description: {
      en: "Snowy anarchy spawn: crates, auto-mine and other warps.",
      ru: "Заснеженный спавн для анархии: кейсы, автошахта и другие варпы."
    },
    fullDescription: {
      en: "A winter spawn for anarchy servers, with a PvP arena on a separate island. Around it — a snowy square with fir trees and lanterns. A start zone shows newcomers where to go and what to do. The palette is cold — snow, light stone and dark wood — so the spawn reads well day and night.",
      ru: "Зимний спавн для серверов режима анархии вместе с ПВП ареной на отдельном острове. Вокруг заснеженная площадь с ёлками и фонарями. Сделана зона старта, где новички понимают, куда идти и что делать. Палитра холодная — снег, светлый камень и тёмное дерево, чтобы спавн читался и днём, и ночью."
    },
    image: "images/kyynet_winter_spawn.png",
    image2: "images/kyynet_winter_spawn_b.png",
    link: ""
  },

  {
    title: {
      en: "Summer anarchy spawn",
      ru: "Летний спавн для анархии"
    },
    tags: ["Spawns", "Анархия"],
    description: {
      en: "Bright summer anarchy spawn: greenery, water and the same portal & warp layout.",
      ru: "Яркий летний спавн для анархий: зелень, вода и та же логика порталов и варпов."
    },
    fullDescription: {
      en: "A summer version of the anarchy spawn in a warm palette. A portal and warps sit in the center, surrounded by grassy areas, trees and a small pond. Stalls and notice boards are tucked under wood-and-leaves canopies.",
      ru: "Летняя версия спавна для анархий в тёплой палитре. В центре портал и варпы, вокруг травяные площадки, деревья и небольшой водоём. Лавки и доски объявлений спрятаны под навесами из дерева и листвы."
    },
    image: "images/summer_spawn_render.png",
    image2: "images/summer_spawn_render_b.png",
    link: ""
  },

  {
    title: {
      en: "Desert anarchy spawn",
      ru: "Пустынный спавн для анархии"
    },
    tags: ["Spawns", "Анархия"],
    description: {
      en: "Sandy anarchy spawn: pyramids, wells and a portal in the middle of the desert.",
      ru: "Песчаный спавн для анархий: пирамиды, колодцы и портал в центре пустыни."
    },
    fullDescription: {
      en: "A desert spawn for anarchy servers. The center is an RTP portal against sand dunes, with warps and a spawn zone nearby. The decor nods to the desert biome: pyramids, wells, dead trees and sandstone columns. The palette is warm — sand, sandstone and terracotta — so the spawn sets the mood of surviving in the heat right away.",
      ru: "Пустынный спавн для серверов режима анархии. Центр — портал РТП на фоне песчаных дюн, рядом варпы и зона спавна. Декор отсылает к пустынному биому: пирамиды, колодцы, высохшие деревья и песчаниковые колонны. Палитра тёплая — песок, песчаник и терракота, чтобы спавн сразу задавал атмосферу выживания в жаре."
    },
    image: "images/desert_spawn_render.png",
    image2: "images/desert_spawn_render_b.png",
    link: ""
  },

  {
    title: {
      en: "Hunger Games map",
      ru: "Карта для голодных игр"
    },
    tags: ["Hunger Games", "Большие проекты"],
    description: {
      en: "A large HG map: a village, a cave, camps, towers and loot bunkers.",
      ru: "Крупная HG-карта: деревня, пещера, лагеря, вышки и бункеры с лутом."
    },
    fullDescription: {
      en: "The biggest project — a map for the Hunger Games mode. Players search for their first loot; a large cave with ore and chests sits in the center, with camps, watchtowers and underground bunkers scattered around the flanks. Each point of interest is its own mini-quest: hold a tower for a position, find valuable loot in a bunker, follow the cave to the final arena. Layouts are placed so the match stays dynamic — players have to move and clash, not camp. The map is built for high player counts and has been tested for flow.",
      ru: "Самый крупный проект — карта для режима голодных игр. Игроки ищут первый лут, в центре большая пещера с рудой и сундуками, на флангах разбросаны лагеря, сторожевые вышки и подземные бункеры. Каждая точка интереса — отдельный мини-квест: на вышке можно занять позицию, в бункере спрятан ценный лут, пещера ведёт к финальной арене. Локации расставлены так, чтобы матч шёл динамично: игроки вынуждены двигаться и сталкиваться, а не отсиживаться. Карта рассчитана на большой онлайн и протестирована на проходимость."
    },
    image: "images/kyynet_ar.png",
    image2: "images/kyynet_ar_b.png",
    link: ""
  },

  {
    title: {
      en: "Autumn lobby",
      ru: "Осеннее лобби"
    },
    tags: ["Autumn", "Лобби"],
    description: {
      en: "A lobby with a simple house, yellow trees and a small farm.",
      ru: "Лобби с простым домиком, желтыми деревьями и маленькой фермой."
    },
    fullDescription: {
      en: "A small autumn lobby. It has a simple house, yellow trees and a small farm.",
      ru: "Небольшое осеннее лобби. На нём стоит простой домик, растут желтые деревья и есть небольшая ферма."
    },
    image: "images/lobby_render.png",
    image2: "images/lobby_render_b.png",
    link: ""
  },

  {
    title: {
      en: "Spruce lobby",
      ru: "Еловое лобби"
    },
    tags: ["Summer", "Лобби"],
    description: {
      en: "A medium lobby among spruces: two unusual houses, a water-tower and a plane.",
      ru: "Среднее лобби среди елок с двумя необычными домами, вышкой с бочкой воды и самолетом."
    },
    fullDescription: {
      en: "A medium-sized lobby among spruce trees. It has two unusually colored houses, a water-barrel tower on the edge, and a plane flying overhead.",
      ru: "Среднее по размеру лобби среди елок. На нём два дома в необычной раскраске, на краю — вышка с бочкой воды, а сверху летает самолет."
    },
    image: "images/second_lobby_render.png",
    image2: "images/second_lobby_render_b.png",
    link: ""
  }

];
