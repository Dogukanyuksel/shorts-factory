/**
 * Y-LABS Holiday 3D Series — single source of truth for the 4-channel
 * "1-Hour Zero-Text Ambience + Interleaved Shorts Funnel" (docs/Y-LABS-HOLIDAY-SERIES.md).
 * Zero voiceover: no Kokoro/TTS anywhere in this series.
 */
export type HolidayChannelId = "physics" | "explainer" | "bio" | "wealth";
export const HOLIDAY_CHANNELS: HolidayChannelId[] = ["physics", "explainer", "bio", "wealth"];

export type HolidayLang = "fr" | "de" | "es" | "tr";

export interface HolidayShort {
  /** 1..8 — publish order (already interleaved: A → B → A-detail → B-detail → Union → Globe → Inside → Union). */
  n: number;
  id: string;
  /** ≤ 50 chars, front-loaded action, zero hashtags. */
  title: string;
  element: string;
  /** One-word comment trigger shown in the final silent bridge. */
  trigger: string;
  lead: string;
  convergence: boolean;
}

export interface HolidaySeries {
  channel: HolidayChannelId;
  brandName: string;
  accentCss: string;
  /** Fixed daily US prime-time publish hour (UTC) for scheduled Shorts. */
  publishHourUtc: number;
  publishMinuteUtc: number;
  categoryId: string;
  masterTitle: string;
  masterAudio: string;
  masterSubject: string;
  chapters: [string, string, string, string];
  localizations: Record<HolidayLang, { title: string; description: string }>;
  shorts: HolidayShort[];
}

export const MASTER_SECONDS = 3600;
export const MASTER_ACT_SECONDS = 900;
export const SHORT_SECONDS = 31;
export const SHORT_BRIDGE_SECONDS = 2.8;
export const SHORT_BRIDGE_TEXT = "FULL 1-HOUR 3D VERSION";
export const IG_COMMENT_TRIGGER = "CHRISTMAS";

/** Master 1-hour tag pool (spec §5A) — cleanYouTubeMetadata trims to the 500-char budget. */
export const MASTER_TAGS = [
  "christmas", "noel", "xmas", "christmas tree", "noel tree", "christmas ambience", "christmas music", "1 hour christmas",
  "4k christmas screensaver", "christmas background", "cozy christmas", "santa claus", "reindeer", "snow globe",
  "christmas snow globe", "winter wonderland", "holiday ambience", "relaxing christmas music", "christmas tv background",
  "3d christmas", "christmas lights", "christmas fireplace", "noel ambience", "christmas sleep music", "festive background",
];
/** Shorts tag pool (spec §5B). */
export const SHORTS_TAGS = [
  "christmas", "noel", "xmas", "christmas tree", "noel tree", "santa claus", "reindeer", "snow globe", "christmas shorts",
  "3d christmas", "satisfying 3d", "christmas animation", "holiday magic", "winter aesthetic", "christmas lights",
  "christmas countdown", "christmas 2026",
];

const s = (n: number, id: string, title: string, element: string, trigger: string, lead: string, convergence = false): HolidayShort => ({
  n, id, title, element, trigger, lead, convergence,
});

export const HOLIDAY_SERIES: Record<HolidayChannelId, HolidaySeries> = {
  physics: {
    channel: "physics",
    brandName: "Kinetic Lab HQ",
    accentCss: "#00F0FF",
    publishHourUtc: 16,
    publishMinuteUtc: 47,
    categoryId: "28",
    masterTitle: "Christmas Tree & Santa 3D (1 Hour) | Relaxing Christmas Ambience & Soft Music",
    masterAudio: "soft winter piano and ethereal ambient pads",
    masterSubject: "100,000 glowing particles self-organize into a Christmas Tree (Noel Tree), Santa Claus, his Reindeer and a magical Christmas Snow Globe",
    chapters: ["Christmas Tree Evolution", "Santa & Winter Magic", "The Christmas Snow Globe", "Grand Holiday Finale"],
    localizations: {
      fr: { title: "Sapin de Noël 3D & Père Noël (1 Heure) | Ambiance de Noël & Musique Douce", description: "" },
      de: { title: "Weihnachtsbaum & Weihnachtsmann 3D (1 Stunde) | Entspannende Weihnachtsmusik", description: "" },
      es: { title: "Árbol de Navidad y Papá Noel 3D (1 Hora) | Música Navideña Relajante y Ambiente", description: "" },
      tr: { title: "Yılbaşı Ağacı & Noel Baba 3D (1 Saat) | Rahatlatıcı Noel ve Yılbaşı Fon Müziği", description: "" },
    },
    shorts: [
      s(1, "holiday-physics-01-tree", "100,000 Particles Build a Christmas Tree", "Christmas Tree Base", "TREE", "100,000 glowing particles spiral out of the dark and lock into a 3D Christmas tree."),
      s(2, "holiday-physics-02-santa", "Starlight Particles Summon Santa's Sleigh", "Santa Claus", "SANTA", "Starlight particles gather tier by tier until Santa and his sleigh appear in 3D."),
      s(3, "holiday-physics-03-ornaments", "Watch Every Ornament Pop Onto the Tree", "Tree Ornaments & Star", "STAR", "Gold and red light particles pop onto the tree one by one — then the crown star ignites."),
      s(4, "holiday-physics-04-reindeer", "Glowing Particles Assemble Santa's Reindeer", "Reindeer Team", "REINDEER", "Four glowing particle reindeer assemble in front of the sleigh — the red-nosed leader last."),
      s(5, "holiday-physics-05-union", "The Sleigh Finally Orbits the Christmas Tree", "The Grand Union", "SLEIGH", "The pieces unite: the sleigh and reindeer lift off and orbit the fully lit tree.", true),
      s(6, "holiday-physics-06-globe", "A Snow Globe Crystallizes From Pure Light", "Snow Globe Shell", "GLOBE", "A translucent particle dome and base crystallize from the ground up."),
      s(7, "holiday-physics-07-inside", "Something Is Forming Inside the Snow Globe", "Inside the Globe", "SNOW", "Tiny glowing pines and a luminous couple form inside the snow globe."),
      s(8, "holiday-physics-08-dance", "The Snow Globe Couple Starts to Dance", "The Snow Dance", "DANCE", "Snow swirls inside the globe as the luminous couple begins a slow dance.", true),
    ],
  },
  explainer: {
    channel: "explainer",
    brandName: "Clear Mechanics",
    accentCss: "#FF9500",
    publishHourUtc: 16,
    publishMinuteUtc: 53,
    categoryId: "27",
    masterTitle: "Mechanical Christmas 3D Workshop (1 Hour) | Soft Holiday Ambience & Music",
    masterAudio: "a soft acoustic Christmas melody with gentle warm ambience",
    masterSubject: "a cozy clockwork workshop where brushed-brass gears stack into a glowing Christmas Tree, an X-ray steel Polar Train assembles itself, and a brass Snow Globe Music Box winds up",
    chapters: ["Clockwork Christmas Tree", "The Mechanical Polar Train", "Snow Globe Music Box", "The Whole Workshop in Motion"],
    localizations: {
      fr: { title: "Atelier de Noël Mécanique 3D (1 Heure) | Ambiance de Fêtes & Musique Douce", description: "" },
      de: { title: "Mechanische Weihnachtswerkstatt 3D (1 Stunde) | Sanfte Weihnachtsmusik", description: "" },
      es: { title: "Taller Navideño Mecánico 3D (1 Hora) | Ambiente Festivo y Música Suave", description: "" },
      tr: { title: "Mekanik Noel Atölyesi 3D (1 Saat) | Yumuşak Yılbaşı Ambiyansı ve Müzik", description: "" },
    },
    shorts: [
      s(1, "holiday-explainer-01-gear-tree", "Brass Gears Lock Into a Christmas Tree", "Clockwork Tree Frame", "GEARS", "Nine brushed-brass gear tiers drop and lock into a clockwork Christmas tree."),
      s(2, "holiday-explainer-02-train", "X-Ray Steel Builds a Polar Train", "Polar Train Chassis", "TRAIN", "An exploded X-ray view snaps back together: wheels, chassis, boiler and cab."),
      s(3, "holiday-explainer-03-lights", "Every Bulb Ignites and the Gears Start Turning", "Tree Lights & Brass Star", "LIGHTS", "Warm filament bulbs pop on tier by tier, the gears start turning and the brass star crowns the tree."),
      s(4, "holiday-explainer-04-pistons", "The Polar Train's Pistons Fire Up", "Train Pistons & Steam", "STEAM", "The pistons engage, the firebox glows and the first steam rolls out."),
      s(5, "holiday-explainer-05-workshop", "The Polar Train Circles the Clockwork Tree", "Workshop Alive", "WORKSHOP", "The pieces unite: the mechanical Polar Train circles the spinning clockwork tree.", true),
      s(6, "holiday-explainer-06-music-box", "A Brass Music Box Snow Globe Assembles", "Music Box Globe", "MUSIC", "An ornate brass base, side gears, a wind-up key and a glass dome lock together."),
      s(7, "holiday-explainer-07-couple", "A Clockwork Couple Rises Inside the Globe", "Clockwork Couple", "CLOCK", "A miniature brass-and-crystal couple rises on a gear turntable inside the globe."),
      s(8, "holiday-explainer-08-waltz", "Wind the Key: The Music Box Waltz Begins", "The Music Box Waltz", "WALTZ", "The key winds, the snow falls and the clockwork couple waltzes.", true),
    ],
  },
  bio: {
    channel: "bio",
    brandName: "Bio Mechanics",
    accentCss: "#34C759",
    publishHourUtc: 16,
    publishMinuteUtc: 59,
    categoryId: "27",
    masterTitle: "Bioluminescent Winter 3D Forest (1 Hour) | Relaxing Christmas Sleep Music",
    masterAudio: "soft, sleep-friendly winter strings and piano",
    masterSubject: "a bioluminescent winter pine grows from glowing roots, a macro ice crystal blooms into a snowflake, and a crystal snow globe forms beneath the Northern Lights",
    chapters: ["The Glowing Winter Pine", "Ice Crystal Bloom & Aurora", "The Crystal Ice Globe", "Living Forest Under the Northern Lights"],
    localizations: {
      fr: { title: "Forêt d'Hiver Bioluminescente 3D (1 Heure) | Musique de Noël Relaxante pour Dormir", description: "" },
      de: { title: "Biolumineszierender Winterwald 3D (1 Stunde) | Weihnachtsmusik zum Einschlafen", description: "" },
      es: { title: "Bosque Invernal Bioluminiscente 3D (1 Hora) | Música Navideña Relajante para Dormir", description: "" },
      tr: { title: "Biyolüminesan Kış Ormanı 3D (1 Saat) | Rahatlatıcı Noel Uyku Müziği", description: "" },
    },
    shorts: [
      s(1, "holiday-bio-01-pine", "A Glowing Pine Grows From Living Light", "Glowing Pine Trunk", "PINE", "Emerald bioluminescent branches weave upward from a single glowing root."),
      s(2, "holiday-bio-02-crystal", "A Frost Seed Blooms Into a 3D Snowflake", "Macro Ice Crystal", "FROST", "A microscopic frost seed branches into a six-armed 3D snowflake."),
      s(3, "holiday-bio-03-berries", "Crimson Berries Light Up the Glowing Pine", "Luminous Berries & Glow", "GLOW", "Crimson and gold organic lights pop along the glowing pine branches."),
      s(4, "holiday-bio-04-aurora", "Northern Lights Ignite Over the Forest", "Aurora Canopy", "AURORA", "Soft emerald and violet Northern Lights ignite above the ice crystal."),
      s(5, "holiday-bio-05-forest", "The Living Winter Forest Comes Alive", "Living Winter Forest", "FOREST", "The pieces unite: glowing pine, drifting snow spores and the pulsing aurora.", true),
      s(6, "holiday-bio-06-globe", "A Crystal Ice Globe Forms in Slow Motion", "Crystal Ice Globe", "GLOBE", "A frosted crystal sphere forms slowly from its icy base upward."),
      s(7, "holiday-bio-07-couple", "Two Glowing Figures Appear Inside the Globe", "Luminous Couple Inside", "LIGHT", "Two glowing winter silhouettes and tiny pines appear inside the crystal globe."),
      s(8, "holiday-bio-08-dance", "The Couple Dances Under Tiny Northern Lights", "Aurora Dance", "DANCE", "Soft snow drifts as the couple dances under a miniature aurora.", true),
    ],
  },
  wealth: {
    channel: "wealth",
    brandName: "Wealth Mechanics",
    accentCss: "#FFD60A",
    publishHourUtc: 17,
    publishMinuteUtc: 5,
    categoryId: "27",
    masterTitle: "Luxury Gold Christmas 3D Ambience (1 Hour) | Soft Holiday Jazz & Screensaver",
    masterAudio: "soft hotel-lobby Christmas jazz piano",
    masterSubject: "liquid gold rises from an obsidian mirror floor into a sculptural Golden Christmas Tree, crystal orbs full of gold stardust descend, and a gold-and-crystal snow globe forms",
    chapters: ["The Liquid Gold Tree", "Crystal Orbs & Gold Stardust", "The Gold & Crystal Snow Globe", "The Full Luxury Showcase"],
    localizations: {
      fr: { title: "Ambiance de Noël Or de Luxe 3D (1 Heure) | Jazz de Noël Doux & Économiseur d'Écran", description: "" },
      de: { title: "Luxus-Goldweihnacht 3D (1 Stunde) | Sanfter Weihnachtsjazz & Bildschirmschoner", description: "" },
      es: { title: "Navidad Dorada de Lujo 3D (1 Hora) | Jazz Navideño Suave y Salvapantallas", description: "" },
      tr: { title: "Lüks Altın Noel Ambiyansı 3D (1 Saat) | Yumuşak Yılbaşı Cazı ve Ekran Koruyucu", description: "" },
    },
    shorts: [
      s(1, "holiday-wealth-01-gold-tree", "Liquid Gold Rises Into a Christmas Tree", "Liquid Gold Tree", "GOLD", "Molten gold rises from an obsidian mirror and sculpts a minimalist Christmas tree."),
      s(2, "holiday-wealth-02-orbs", "Crystal Orbs Full of Gold Dust Drop In", "Crystal Orbs", "CRYSTAL", "Seven transparent crystal orbs filled with gold stardust drop onto the mirror."),
      s(3, "holiday-wealth-03-crown", "A Golden Star Crowns the Gold Tree", "Golden Shimmer & Crown", "CROWN", "A warm spotlight ignites the reflections and a golden star crowns the tree."),
      s(4, "holiday-wealth-04-gold-snow", "Gold-Leaf Snow Falls on Black Glass", "Gold-Leaf Snow", "SNOW", "Micro gold flakes drift down around the crystal orbs onto the obsidian floor."),
      s(5, "holiday-wealth-05-showcase", "The Full Gold Christmas Showcase", "Luxury Showcase", "LUXURY", "The pieces unite: the rotating gold tree, orbiting crystal orbs and golden snowfall.", true),
      s(6, "holiday-wealth-06-globe", "A Gold and Crystal Snow Globe Forms", "Obsidian & Gold Snow Globe", "GLOBE", "A sleek gold pedestal and a crystal dome form on black glass."),
      s(7, "holiday-wealth-07-couple", "A Golden Couple Forms Inside the Globe", "Golden Couple Inside", "COUPLE", "A sculptural golden couple forms inside the crystal globe."),
      s(8, "holiday-wealth-08-waltz", "The Golden Waltz in Slow Motion", "Golden Waltz", "WALTZ", "Gold stardust swirls as the golden couple waltzes in slow motion.", true),
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Localized descriptions (spec §5D) — zero text / zero voice → metadata */
/* ------------------------------------------------------------------ */
const LOCAL_TEMPLATES: Record<HolidayLang, (sr: HolidaySeries) => string> = {
  fr: (sr) =>
    `Détendez-vous et transformez votre téléviseur ou votre écran avec cette ambiance de Noël 3D d'une heure, sans texte ni voix : ${FR_SUBJECT[sr.channel]}, accompagnés d'une douce musique instrumentale de Noël.\n\n` +
    `Idéal comme économiseur d'écran de Noël en 4K et fond d'écran festif pour étudier, dormir, recevoir ou simplement se détendre à la maison.\n\n` +
    `Chapitres :\n00:00 ${FR_CHAPTERS[sr.channel][0]}\n15:00 ${FR_CHAPTERS[sr.channel][1]}\n30:00 ${FR_CHAPTERS[sr.channel][2]}\n45:00 ${FR_CHAPTERS[sr.channel][3]}`,
  de: (sr) =>
    `Entspann dich und verwandle deinen Fernseher oder Monitor mit diesem einstündigen 3D-Weihnachtsambiente – ganz ohne Text und ohne Sprecher: ${DE_SUBJECT[sr.channel]}, begleitet von sanfter instrumentaler Weihnachtsmusik.\n\n` +
    `Perfekt als 4K-Weihnachts-Bildschirmschoner und gemütlicher Festtagshintergrund zum Lernen, Schlafen, Feiern oder Entspannen.\n\n` +
    `Kapitel:\n00:00 ${DE_CHAPTERS[sr.channel][0]}\n15:00 ${DE_CHAPTERS[sr.channel][1]}\n30:00 ${DE_CHAPTERS[sr.channel][2]}\n45:00 ${DE_CHAPTERS[sr.channel][3]}`,
  es: (sr) =>
    `Relájate y transforma tu televisor o monitor con este ambiente navideño en 3D de una hora, sin texto ni voz: ${ES_SUBJECT[sr.channel]}, acompañados de suave música instrumental navideña.\n\n` +
    `Ideal como salvapantallas navideño 4K y fondo festivo para estudiar, dormir, celebrar o descansar en casa.\n\n` +
    `Capítulos:\n00:00 ${ES_CHAPTERS[sr.channel][0]}\n15:00 ${ES_CHAPTERS[sr.channel][1]}\n30:00 ${ES_CHAPTERS[sr.channel][2]}\n45:00 ${ES_CHAPTERS[sr.channel][3]}`,
  tr: (sr) =>
    `Bu 1 saatlik, yazısız ve sessiz anlatımsız 3D Yılbaşı ambiyansıyla televizyonunu ya da ekranını dönüştür: ${TR_SUBJECT[sr.channel]} — yumuşak enstrümantal Noel müziği eşliğinde.\n\n` +
    `Ders çalışırken, uyurken, yılbaşı partisinde ya da evde dinlenirken 4K Yılbaşı ekran koruyucu ve sıcak bir Noel fonu olarak tasarlandı.\n\n` +
    `Bölümler:\n00:00 ${TR_CHAPTERS[sr.channel][0]}\n15:00 ${TR_CHAPTERS[sr.channel][1]}\n30:00 ${TR_CHAPTERS[sr.channel][2]}\n45:00 ${TR_CHAPTERS[sr.channel][3]}`,
};

const FR_SUBJECT: Record<HolidayChannelId, string> = {
  physics: "100 000 particules lumineuses forment un sapin de Noël, le Père Noël, ses rennes et une boule à neige magique",
  explainer: "un atelier d'horlogerie où des engrenages en laiton forment un sapin de Noël, un train polaire en acier s'assemble et une boîte à musique boule à neige se remonte",
  bio: "un sapin bioluminescent pousse depuis des racines lumineuses, un cristal de glace s'épanouit en flocon et une boule à neige de cristal se forme sous les aurores boréales",
  wealth: "de l'or liquide s'élève d'un sol miroir en obsidienne pour sculpter un sapin doré, des sphères de cristal remplies de poussière d'or descendent et une boule à neige en or et cristal se forme",
};
const DE_SUBJECT: Record<HolidayChannelId, string> = {
  physics: "100.000 leuchtende Partikel formen einen Weihnachtsbaum, den Weihnachtsmann, seine Rentiere und eine magische Schneekugel",
  explainer: "eine gemütliche Uhrwerk-Werkstatt, in der Messingzahnräder einen Weihnachtsbaum bilden, sich ein Polarzug aus Stahl selbst zusammensetzt und eine Schneekugel-Spieluhr aufgezogen wird",
  bio: "eine biolumineszierende Wintertanne wächst aus leuchtenden Wurzeln, ein Eiskristall erblüht zur Schneeflocke und unter dem Polarlicht entsteht eine Kristall-Schneekugel",
  wealth: "flüssiges Gold steigt aus einem Obsidian-Spiegelboden zu einem goldenen Weihnachtsbaum empor, Kristallkugeln voller Goldstaub schweben herab und eine Schneekugel aus Gold und Kristall entsteht",
};
const ES_SUBJECT: Record<HolidayChannelId, string> = {
  physics: "100.000 partículas luminosas forman un árbol de Navidad, a Papá Noel, sus renos y una mágica bola de nieve",
  explainer: "un acogedor taller de relojería donde engranajes de latón forman un árbol de Navidad, un tren polar de acero se ensambla solo y una caja de música con bola de nieve cobra vida",
  bio: "un pino bioluminiscente crece desde raíces de luz, un cristal de hielo florece en copo de nieve y una bola de nieve de cristal se forma bajo la aurora boreal",
  wealth: "oro líquido surge de un suelo espejo de obsidiana para esculpir un árbol de Navidad dorado, esferas de cristal llenas de polvo de oro descienden y se forma una bola de nieve de oro y cristal",
};
const TR_SUBJECT: Record<HolidayChannelId, string> = {
  physics: "100.000 parlayan parçacık kendiliğinden bir Yılbaşı ağacına, Noel Baba'ya, ren geyiklerine ve büyülü bir kar küresine dönüşüyor",
  explainer: "pirinç dişlilerin bir Yılbaşı ağacına dönüştüğü, çelik bir kutup treninin kendi kendine birleştiği ve kar küresi müzik kutusunun kurulduğu sıcak bir saat atölyesi",
  bio: "parlayan köklerden biyolüminesan bir kış çamı büyüyor, bir buz kristali kar tanesine dönüşüyor ve kuzey ışıkları altında kristal bir kar küresi oluşuyor",
  wealth: "obsidyen ayna zeminden yükselen sıvı altın heykelsi bir Yılbaşı ağacına dönüşüyor, altın tozuyla dolu kristal küreler süzülüyor ve altın-kristal bir kar küresi oluşuyor",
};
const FR_CHAPTERS: Record<HolidayChannelId, string[]> = {
  physics: ["Le Sapin de Noël", "Le Père Noël & la Magie de l'Hiver", "La Boule à Neige", "Grand Final de Noël"],
  explainer: ["Le Sapin Mécanique", "Le Train Polaire Mécanique", "La Boîte à Musique Boule à Neige", "Tout l'Atelier en Mouvement"],
  bio: ["Le Sapin Lumineux", "Cristal de Glace & Aurore", "La Boule de Glace en Cristal", "La Forêt Vivante sous les Aurores"],
  wealth: ["Le Sapin d'Or Liquide", "Sphères de Cristal & Poussière d'Or", "La Boule à Neige Or & Cristal", "La Vitrine de Luxe"],
};
const DE_CHAPTERS: Record<HolidayChannelId, string[]> = {
  physics: ["Der Weihnachtsbaum entsteht", "Weihnachtsmann & Wintermagie", "Die Weihnachts-Schneekugel", "Das große Finale"],
  explainer: ["Der Uhrwerk-Weihnachtsbaum", "Der mechanische Polarzug", "Die Schneekugel-Spieluhr", "Die ganze Werkstatt in Bewegung"],
  bio: ["Die leuchtende Wintertanne", "Eiskristall & Polarlicht", "Die Kristall-Schneekugel", "Der lebendige Wald unter dem Polarlicht"],
  wealth: ["Der Baum aus flüssigem Gold", "Kristallkugeln & Goldstaub", "Die Schneekugel aus Gold & Kristall", "Das große Luxus-Finale"],
};
const ES_CHAPTERS: Record<HolidayChannelId, string[]> = {
  physics: ["El Árbol de Navidad", "Papá Noel y la Magia del Invierno", "La Bola de Nieve", "Gran Final Navideño"],
  explainer: ["El Árbol de Engranajes", "El Tren Polar Mecánico", "La Caja de Música con Bola de Nieve", "Todo el Taller en Movimiento"],
  bio: ["El Pino Luminoso", "Cristal de Hielo y Aurora", "La Bola de Hielo de Cristal", "El Bosque Vivo bajo la Aurora"],
  wealth: ["El Árbol de Oro Líquido", "Esferas de Cristal y Polvo de Oro", "La Bola de Nieve de Oro y Cristal", "La Gran Vitrina de Lujo"],
};
const TR_CHAPTERS: Record<HolidayChannelId, string[]> = {
  physics: ["Yılbaşı Ağacı Oluşuyor", "Noel Baba ve Kış Büyüsü", "Noel Kar Küresi", "Büyük Final"],
  explainer: ["Mekanik Yılbaşı Ağacı", "Mekanik Kutup Treni", "Kar Küresi Müzik Kutusu", "Tüm Atölye Hareket Halinde"],
  bio: ["Parlayan Kış Çamı", "Buz Kristali ve Kuzey Işıkları", "Kristal Buz Küresi", "Kuzey Işıkları Altında Canlı Orman"],
  wealth: ["Sıvı Altın Ağaç", "Kristal Küreler ve Altın Tozu", "Altın-Kristal Kar Küresi", "Büyük Lüks Final"],
};

export const PUBLIC_DOMAIN_CAROLS = [
  "Silent Night (Gruber, 1818)",
  "Jingle Bells (Pierpont, 1857)",
  "Deck the Halls (traditional Welsh)",
  "We Wish You a Merry Christmas (traditional English)",
  "O Christmas Tree (traditional German)",
  "Joy to the World (Mason, 1839)",
];

export function buildMasterDescription(sr: HolidaySeries): string {
  const subject = sr.masterSubject.charAt(0).toUpperCase() + sr.masterSubject.slice(1);
  return [
    `Relax and transform your TV or monitor with this 1-Hour 3D Christmas & Noel visual ambience. ${subject} — slowly forming and evolving in real-time 3D, accompanied by ${sr.masterAudio}.`,
    "",
    "Designed as a zero-text, zero-loop 4K Christmas Screensaver and Cozy Holiday Background for studying, sleeping, holiday parties, or relaxing at home.",
    "",
    "Chapters:",
    `00:00 ${sr.chapters[0]}`,
    `15:00 ${sr.chapters[1]}`,
    `30:00 ${sr.chapters[2]}`,
    `45:00 ${sr.chapters[3]}`,
    "",
    `Visuals: original real-time 3D simulation by ${sr.brandName}. Music: original instrumental arrangements of public-domain carols (${PUBLIC_DOMAIN_CAROLS.join(", ")}) — no voiceover, no sound effects.`,
    "",
    "#christmas #noel #christmastree #christmasambience",
  ].join("\n");
}

export function buildMasterLocalizations(sr: HolidaySeries): Record<HolidayLang, { title: string; description: string }> {
  const out = {} as Record<HolidayLang, { title: string; description: string }>;
  for (const lang of Object.keys(sr.localizations) as HolidayLang[]) {
    out[lang] = { title: sr.localizations[lang].title, description: LOCAL_TEMPLATES[lang](sr) };
  }
  return out;
}

export function buildShortPinnedComment(masterUrl: string): string {
  return `Want to see them all unite right now without waiting? Watch the full 1-Hour Zero-Text 3D Ambience 👉 ${masterUrl}`;
}

export function buildShortDescription(sr: HolidaySeries, sh: HolidayShort, masterUrl: string): string {
  return [
    sh.lead,
    "",
    `🎄 Watch the full 1-Hour Zero-Text 3D Ambience: ${masterUrl}`,
    `💬 Comment "${sh.trigger}" if you want the next piece sooner.`,
    "",
    `Part ${sh.n} of 8 — ${sr.brandName} Holiday 3D Series (original real-time 3D simulation). Music: original arrangement of a public-domain carol.`,
    "",
    "#christmas #noel #christmastree",
  ].join("\n");
}

export function buildInstagramHolidayCaption(sr: HolidaySeries, sh: HolidayShort): string {
  return [
    sh.title,
    "",
    `💬 Comment ${IG_COMMENT_TRIGGER} for the full 1-Hour 3D YouTube link.`,
    `Full 1-Hour 3D Ambience on YouTube: ${sr.brandName}`,
    "",
    sh.lead,
    "",
    "#christmas #noel #christmastree #satisfying #3danimation #holidaymagic",
  ].join("\n");
}

export function buildIgTriggerReply(sr: HolidaySeries, masterUrl: string): string {
  return `🎄 Here you go — the full 1-Hour Zero-Text 3D Ambience: ${masterUrl} (also on YouTube: ${sr.brandName})`;
}

/* ------------------------------------------------------------------ */
/* Season window + interleaved rollout                                  */
/* ------------------------------------------------------------------ */
export const HOLIDAY_WINDOW = { start: "2026-11-30", end: "2027-01-06" };

/**
 * Channels that run the holiday series. Bio + Wealth were cancelled on 2026-11-30 (unverified channels rejected
 * the 1-hour masters; owner decided they stay on the standard narrated pipeline). Override: HOLIDAY_CHANNELS=a,b.
 */
export const HOLIDAY_CHANNELS_DEFAULT = ["physics", "explainer"] as const;
export function isHolidayChannel(channel: string, env: NodeJS.ProcessEnv = process.env): boolean {
  const list = (env.HOLIDAY_CHANNELS || HOLIDAY_CHANNELS_DEFAULT.join(",")).split(",").map((c) => c.trim().toLowerCase()).filter(Boolean);
  return list.includes(channel);
}

export function isHolidaySeasonActive(now: Date = new Date(), env: NodeJS.ProcessEnv = process.env): boolean {
  const mode = (env.HOLIDAY_MODE || "auto").trim().toLowerCase();
  if (mode === "off") return false;
  if (mode === "on") return true;
  const day = now.toISOString().slice(0, 10);
  return day >= (env.HOLIDAY_START || HOLIDAY_WINDOW.start) && day <= (env.HOLIDAY_END || HOLIDAY_WINDOW.end);
}

/** Holiday Shorts per day. Default 0: the holiday series runs on the 1-hour long-form only (2026-11-30 decision). */
export function resolveHolidayShortsPerDay(env: NodeJS.ProcessEnv = process.env): number {
  const raw = env.HOLIDAY_SHORTS_PER_DAY;
  const n = raw === undefined || raw === "" ? 0 : Number(raw);
  return Number.isFinite(n) && n >= 0 && n <= 2 ? Math.floor(n) : 0;
}

/**
 * Next scheduled publish time for a holiday Short. Two fixed daily US prime-time slots per channel
 * (primary + 4h30 later, e.g. physics 16:47 & 21:17 UTC = 11:47 AM & 4:17 PM ET) so a Short whose
 * upload misses the first slot still goes live the SAME US day. Always ≥ minLeadMinutes ahead
 * so YouTube finishes HD/VP9 processing before release.
 */
export function nextPublishSlot(sr: HolidaySeries, now: Date = new Date(), minLeadMinutes = 90): Date {
  const earliest = now.getTime() + minLeadMinutes * 60_000;
  for (let day = 0; day < 3; day++) {
    for (const offsetMin of [0, 270]) {
      const slot = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + day, sr.publishHourUtc, sr.publishMinuteUtc + offsetMin));
      if (slot.getTime() >= earliest) return slot;
    }
  }
  return new Date(earliest);
}

export function getHolidaySeries(channel: string): HolidaySeries {
  const sr = HOLIDAY_SERIES[channel as HolidayChannelId];
  if (!sr) throw new Error(`Geçersiz tatil kanalı: ${channel}`);
  return sr;
}
