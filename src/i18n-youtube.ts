import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import type { NetworkChannelId } from "./network-links.js";

/**
 * 28 Dilde (en + 27 hedef dil) YouTube Yerelleştirme (`localizations`) ve Çok Dilli Altyazı Motoru.
 * - `videos.insert(part="snippet,status,localizations")` 0 ekstra YouTube API kotası harcar.
 * - 1. Öncelik: Diskteki deterministik çeviri önbelleği (`state/i18n-cache.json`) → $0, anında, API anahtarı olmadan çalışır.
 * - 2. Öncelik: Gemini Flash (`GEMINI_API_KEY` veya `SES_GEMINI_API_KEY`) tek JSON çağrısıyla 27 dile çeviri.
 * - 3. Öncelik: Hata veya anahtar yokluğunda güvenli boş dönüş (video yüklemesi asla durmaz).
 */

export const YOUTUBE_LOCALIZATION_LANGS = [
  "tr",
  "es",
  "pt",
  "de",
  "fr",
  "it",
  "ru",
  "ar",
  "hi",
  "id",
  "ja",
  "ko",
  "zh-Hans",
  "zh-Hant",
  "pl",
  "nl",
  "sv",
  "vi",
  "th",
  "uk",
  "ro",
  "cs",
  "el",
  "hu",
  "ms",
  "fil",
  "bn",
] as const;

export type YouTubeLangCode = (typeof YOUTUBE_LOCALIZATION_LANGS)[number];

export type LocalizedEntry = { title: string; description: string };
export type YouTubeLocalizationsMap = Record<string, LocalizedEntry>;

/** Long-form `.srt` captions.insert kotası (400 birim/dil) için en yüksek ROI 3 dil (toplam 1.200 birim). */
export const LONGFORM_CAPTION_LANGS: Array<{ code: YouTubeLangCode; name: string }> = [
  { code: "es", name: "Español" },
  { code: "de", name: "Deutsch" },
  { code: "pt", name: "Português" },
];

const LANG_NAMES: Record<YouTubeLangCode, string> = {
  tr: "Turkish",
  es: "Spanish",
  pt: "Portuguese (Brazil)",
  de: "German",
  fr: "French",
  it: "Italian",
  ru: "Russian",
  ar: "Arabic",
  hi: "Hindi",
  id: "Indonesian",
  ja: "Japanese",
  ko: "Korean",
  "zh-Hans": "Simplified Chinese",
  "zh-Hant": "Traditional Chinese",
  pl: "Polish",
  nl: "Dutch",
  sv: "Swedish",
  vi: "Vietnamese",
  th: "Thai",
  uk: "Ukrainian",
  ro: "Romanian",
  cs: "Czech",
  el: "Greek",
  hu: "Hungarian",
  ms: "Malay",
  fil: "Filipino",
  bn: "Bengali",
};

const CACHE_PATH = resolve("state/i18n-cache.json");

type I18nCacheFile = {
  /** Keyed by videoId or normalized English title */
  videos: Record<string, YouTubeLocalizationsMap>;
};

let memCache: I18nCacheFile | null = null;

export function normalizeCacheKey(title: string): string {
  return title
    .toLowerCase()
    .replace(/#shorts\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

export async function loadI18nCache(): Promise<I18nCacheFile> {
  if (memCache) return memCache;
  try {
    const raw = await readFile(CACHE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<I18nCacheFile>;
    memCache = { videos: parsed.videos && typeof parsed.videos === "object" ? parsed.videos : {} };
  } catch {
    memCache = { videos: {} };
  }
  return memCache;
}

export async function saveI18nCache(cache: I18nCacheFile): Promise<void> {
  memCache = cache;
  await mkdir(dirname(CACHE_PATH), { recursive: true });
  await writeFile(CACHE_PATH, `${JSON.stringify(cache, null, 2)}\n`, "utf8");
}

/** YouTube kurallarına göre başlık (≤100) ve açıklama (≤5000) temizler; geçersiz/boş kayıtları eler. */
export function sanitizeLocalizations(
  raw: Record<string, { title?: string; description?: string }>,
  fallbackDescription: string,
  preserveShortsTag = false,
): YouTubeLocalizationsMap {
  const out: YouTubeLocalizationsMap = {};
  for (const lang of YOUTUBE_LOCALIZATION_LANGS) {
    const entry = raw[lang];
    if (!entry || typeof entry.title !== "string") continue;
    let title = entry.title.replace(/[\r\n]+/g, " ").replace(/\s{2,}/g, " ").trim();
    if (!title) continue;
    if (preserveShortsTag && !/#shorts\b/i.test(title) && title.length <= 92) {
      title = `${title} #shorts`;
    }
    title = title.slice(0, 100).trim();
    const desc = (typeof entry.description === "string" && entry.description.trim()
      ? entry.description.trim()
      : fallbackDescription
    ).slice(0, 5000);
    out[lang] = { title, description: desc };
  }
  return out;
}

function getGeminiKey(): string {
  return (process.env.GEMINI_API_KEY || process.env.SES_GEMINI_API_KEY || "").trim();
}

async function callGeminiJson<T>(prompt: string, timeoutMs = 45_000): Promise<T | null> {
  const apiKey = getGeminiKey();
  if (!apiKey) return null;

  const models = ["gemini-flash-lite-latest", "gemini-2.5-flash-lite", "gemini-3.5-flash-lite"];
  for (const model of models) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.2,
              responseMimeType: "application/json",
            },
          }),
          signal: AbortSignal.timeout(timeoutMs),
        },
      );
      if (res.status === 404) continue;
      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        console.warn(`[i18n] Gemini ${model} HTTP ${res.status}: ${txt.slice(0, 160)}`);
        continue;
      }
      const data = (await res.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (!text) continue;
      return JSON.parse(text) as T;
    } catch (err) {
      console.warn(`[i18n] Gemini ${model} hata: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
  return null;
}

const GTX_LANG_MAP: Partial<Record<YouTubeLangCode, string>> = {
  "zh-Hans": "zh-CN",
  "zh-Hant": "zh-TW",
  fil: "tl",
};

async function translateSingleGtx(text: string, lang: YouTubeLangCode): Promise<string | null> {
  if (!text.trim()) return "";
  const tl = GTX_LANG_MAP[lang] || lang;
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(tl)}&dt=t&q=${encodeURIComponent(text)}`;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(12_000) });
    if (!res.ok) return null;
    const json = (await res.json()) as [Array<[string, ...unknown[]]>];
    if (!Array.isArray(json?.[0])) return null;
    return json[0].map((seg) => (typeof seg?.[0] === "string" ? seg[0] : "")).join("").trim();
  } catch {
    return null;
  }
}

async function translateAllViaGtx(
  cleanTitle: string,
  coreDesc: string,
): Promise<Record<string, { title?: string; description?: string }>> {
  const out: Record<string, { title?: string; description?: string }> = {};
  const sep = "\n|||\n";
  const combined = coreDesc && coreDesc !== cleanTitle ? `${cleanTitle}${sep}${coreDesc}` : cleanTitle;
  const concurrency = 6;
  let idx = 0;
  async function worker() {
    while (idx < YOUTUBE_LOCALIZATION_LANGS.length) {
      const lang = YOUTUBE_LOCALIZATION_LANGS[idx++];
      const translated = await translateSingleGtx(combined, lang);
      if (!translated) continue;
      if (combined.includes(sep) && translated.includes("|||")) {
        const [t, ...rest] = translated.split("|||");
        out[lang] = { title: t.trim(), description: rest.join(" ").trim() };
      } else {
        out[lang] = { title: translated.trim(), description: translated.trim() };
      }
    }
  }
  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  return out;
}

/**
 * Bir videonun başlık ve açıklamasını 27 hedef dile çevirir (1. cache, 2. Gemini Flash, 3. anahtarsız Google Translate).
 * Başarısız olursa `{}` döner (yüklemeyi asla bloklamaz).
 */
export async function buildVideoLocalizations(opts: {
  title: string;
  description: string;
  cacheKey?: string;
  isShort?: boolean;
  persistCache?: boolean;
}): Promise<YouTubeLocalizationsMap> {
  const isShort = opts.isShort ?? /#shorts\b/i.test(opts.title);
  const key = opts.cacheKey || normalizeCacheKey(opts.title);
  const cache = await loadI18nCache();

  const hit = cache.videos[key] || cache.videos[normalizeCacheKey(opts.title)];
  if (hit && Object.keys(hit).length >= 10) {
    return sanitizeLocalizations(hit, opts.description, isShort);
  }

  // Açıklamadan sadece ilk 350 karakterlik özet çevrilir, ardından tüm URL/kanal link bloğu aynen eklenir.
  const descLines = opts.description.split("\n");
  const urlStartIdx = descLines.findIndex((l) => /https?:\/\/|🔔 Subscribe|🌐 Our 4-Channel/i.test(l));
  const coreDesc = (urlStartIdx > 0 ? descLines.slice(0, urlStartIdx) : descLines.slice(0, 4))
    .join("\n")
    .trim()
    .slice(0, 450);
  const footerBlock = urlStartIdx > 0 ? `\n\n${descLines.slice(urlStartIdx).join("\n").trim()}` : "";
  const cleanTitle = opts.title.replace(/#shorts\b/gi, "").trim();

  const langList = YOUTUBE_LOCALIZATION_LANGS.map((c) => `"${c}": ${LANG_NAMES[c]}`).join(", ");
  const prompt = [
    `Translate this YouTube video title and short description into ALL 27 languages below.`,
    `Return ONLY a valid JSON object where each key is the exact language code and each value is {"title": "...", "description": "..."}.`,
    `Rules:`,
    `- Keep titles punchy, natural, high-CTR for native speakers, strictly <= 90 characters.`,
    `- Do NOT translate brand names (Kinetic Lab HQ, Clear Mechanics, Wealth Mechanics, Bio Mechanics).`,
    `- Keep numbers, currency ($), and units accurate.`,
    `- Do NOT include #shorts in the translated title (it is added automatically if needed).`,
    `- Languages: { ${langList} }`,
    ``,
    `English Title: ${cleanTitle}`,
    `English Description: ${coreDesc || cleanTitle}`,
  ].join("\n");

  let translated = await callGeminiJson<Record<string, { title?: string; description?: string }>>(prompt);
  if (!translated || typeof translated !== "object" || Object.keys(translated).length < 10) {
    translated = await translateAllViaGtx(cleanTitle, coreDesc || cleanTitle);
  }
  if (!translated || !Object.keys(translated).length) return {};

  const merged: Record<string, { title?: string; description?: string }> = {};
  for (const lang of YOUTUBE_LOCALIZATION_LANGS) {
    const item = translated[lang];
    if (!item?.title) continue;
    merged[lang] = {
      title: item.title,
      description: `${(item.description || coreDesc).trim()}${footerBlock}`.trim(),
    };
  }

  const clean = sanitizeLocalizations(merged, opts.description, isShort);
  if (Object.keys(clean).length > 0) {
    cache.videos[key] = clean;
    if (opts.persistCache) {
      await saveI18nCache(cache);
    }
  }
  return clean;
}

/**
 * Bir `.srt` dosyasını hedef dile çevirir (zaman damgaları ve sıra numaraları %100 korunur).
 */
export async function translateSrtContent(srtText: string, lang: YouTubeLangCode): Promise<string | null> {
  if (!srtText.trim() || !getGeminiKey()) return null;
  const prompt = [
    `Translate the subtitle text inside this SRT file into natural ${LANG_NAMES[lang]} (${lang}).`,
    `Return ONLY a JSON object: {"srt": "<translated SRT content>"}.`,
    `Rules:`,
    `- Preserve every cue index and timestamp line (00:00:00,000 --> 00:00:00,000) EXACTLY.`,
    `- Translate only the spoken lines cleanly and concisely.`,
    ``,
    srtText.slice(0, 28_000),
  ].join("\n");
  const res = await callGeminiJson<{ srt?: string }>(prompt, 60_000);
  const out = res?.srt?.trim();
  if (!out || !out.includes("-->")) return null;
  return out;
}

/** 4 Y-LABS kanalı için 27 dilde hazır (0 maliyetli, deterministik) kanal açıklamaları. */
const CHANNEL_BIO_TEMPLATES: Record<NetworkChannelId, { enTitle: string; enDesc: string; local: Record<YouTubeLangCode, string> }> = {
  physics: {
    enTitle: "Kinetic Lab HQ",
    enDesc: "3D physics simulations, chaos theory, orbital mechanics & visual science experiments in 60fps. New 3D breakdowns every day.",
    local: {
      tr: "60fps 3D fizik simülasyonları, kaos teorisi, yörünge mekaniği ve görsel bilim deneyleri. Her gün yeni 3D analiz.",
      es: "Simulaciones de física 3D a 60fps, teoría del caos, mecánica orbital y experimentos científicos visuales cada día.",
      pt: "Simulações de física 3D em 60fps, teoria do caos, mecânica orbital e experimentos científicos visuais todos os dias.",
      de: "3D-Physiksimulationen in 60fps, Chaostheorie, Himmelsmechanik & visuelle Wissenschaftsexperimente – jeden Tag neu.",
      fr: "Simulations physiques 3D en 60fps, théorie du chaos, mécanique orbitale et expériences scientifiques visuelles chaque jour.",
      it: "Simulazioni fisiche 3D a 60fps, teoria del caos, meccanica orbitale ed esperimenti scientifici visivi ogni giorno.",
      ru: "3D-симуляции физики в 60fps, теория хаоса, орбитальная механика и наглядные научные эксперименты каждый день.",
      ar: "محاكاة فيزيائية ثلاثية الأبعاد بسرعة 60 إطارًا، نظرية الفوضى، ميكانيكا المدارات وتجارب علمية بصرية يوميًا.",
      hi: "60fps में 3D फिजिक्स सिमुलेशन, केओस थ्योरी, ऑर्बिटल मैकेनिक्स और विजुअल साइंस प्रयोग। हर दिन नया 3D वीडियो।",
      id: "Simulasi fisika 3D 60fps, teori kekacauan, mekanika orbital & eksperimen sains visual setiap hari.",
      ja: "60fpsの3D物理シミュレーション、カオス理論、軌道力学、視覚的な科学実験を毎日お届けします。",
      ko: "60fps 3D 물리 시뮬레이션, 카오스 이론, 궤도 역학 및 시각 과학 실험을 매일 공개합니다.",
      "zh-Hans": "60fps 3D物理模拟、混沌理论、轨道力学与视觉科学实验，每日更新。",
      "zh-Hant": "60fps 3D物理模擬、混沌理論、軌道力學與視覺科學實驗，每日更新。",
      pl: "Symulacje fizyki 3D w 60fps, teoria chaosu, mechanika orbitalna i wizualne eksperymenty naukowe każdego dnia.",
      nl: "3D-fysicasimulaties in 60fps, chaostheorie, baanmechanica en visuele wetenschapsexperimenten – elke dag nieuw.",
      sv: "3D-fysiksimuleringar i 60fps, kaosteori, omloppsmekanik och visuella vetenskapsexperiment varje dag.",
      vi: "Mô phỏng vật lý 3D 60fps, lý thuyết hỗn loạn, cơ học quỹ đạo và thí nghiệm khoa học trực quan mỗi ngày.",
      th: "การจำลองฟิสิกส์ 3D 60fps ทฤษฎีความโกลาหล กลศาสตร์วงโคจร และการทดลองวิทยาศาสตร์แบบภาพทุกวัน",
      uk: "3D-симуляції фізики у 60fps, теорія хаосу, орбітальна механіка та наочні наукові експерименти щодня.",
      ro: "Simulări de fizică 3D la 60fps, teoria haosului, mecanică orbitală și experimente științifice vizuale zilnic.",
      cs: "3D fyzikální simulace v 60fps, teorie chaosu, orbitální mechanika a vizuální vědecké experimenty každý den.",
      el: "Προσομοιώσεις φυσικής 3D σε 60fps, θεωρία χάους, τροχιακή μηχανική και οπτικά επιστημονικά πειράματα καθημερινά.",
      hu: "60fps 3D fizikai szimulációk, káoszelmélet, égi mechanika és látványos tudományos kísérletek minden nap.",
      ms: "Simulasi fizik 3D 60fps, teori kekacauan, mekanik orbit & eksperimen sains visual setiap hari.",
      fil: "Mga 3D physics simulation sa 60fps, chaos theory, orbital mechanics at visual science experiments araw-araw.",
      bn: "60fps-এ 3D ফিজিক্স সিমুলেশন, কেওস থিওরি, অরবিটাল মেকানিক্স এবং ভিজ্যুয়াল সায়েন্স এক্সপেরিমেন্ট প্রতিদিন।",
    },
  },
  explainer: {
    enTitle: "Clear Mechanics",
    enDesc: "3D X-Ray engineering breakdowns showing how everyday machines, engines, locks, and modern tech actually work.",
    local: {
      tr: "Günlük makinelerin, motorların, kilitlerin ve modern teknolojinin nasıl çalıştığını gösteren 3D röntgen mühendislik analizleri.",
      es: "Análisis de ingeniería 3D con rayos X que muestran cómo funcionan realmente las máquinas, motores y tecnología moderna.",
      pt: "Análises de engenharia 3D em raio-X mostrando como máquinas, motores e tecnologias modernas realmente funcionam.",
      de: "3D-Röntgen-Technikanalysen: So funktionieren Maschinen, Motoren, Schlösser und moderne Technik wirklich.",
      fr: "Analyses d'ingénierie 3D aux rayons X montrant comment fonctionnent vraiment les machines, moteurs et technologies modernes.",
      it: "Analisi di ingegneria 3D a raggi X per scoprire come funzionano davvero macchine, motori e tecnologie moderne.",
      ru: "3D-рентген разборы инженерии: как на самом деле работают машины, двигатели, замки и современные технологии.",
      ar: "شروحات هندسية ثلاثية الأبعاد بالأشعة السينية تكشف كيف تعمل الآلات والمحركات والتقنيات الحديثة فعليًا.",
      hi: "3D एक्स-रे इंजीनियरिंग ब्रेकडाउन जो दिखाते हैं कि मशीनें, इंजन और आधुनिक तकनीक वास्तव में कैसे काम करती हैं।",
      id: "Bedah teknik 3D X-Ray yang menunjukkan cara kerja mesin, motor, dan teknologi modern secara nyata.",
      ja: "身近な機械、エンジン、鍵、最新テクノロジーの仕組みを3Dレントゲン映像で分かりやすく解説します。",
      ko: "일상 속 기계, 엔진, 자물쇠, 최신 기술의 작동 원리를 3D X-레이 엔지니어링으로 알기 쉽게 해부합니다.",
      "zh-Hans": "3D透视工程拆解：直观展示日常机器、发动机、锁具与现代科技的真实运作原理。",
      "zh-Hant": "3D透視工程拆解：直觀展示日常機器、發動機、鎖具與現代科技的真實運作原理。",
      pl: "Inżynieryjne przekroje 3D X-Ray pokazujące, jak naprawdę działają maszyny, silniki i nowoczesne technologie.",
      nl: "3D röntgen-techniekanalyses die laten zien hoe alledaagse machines, motoren en moderne technologie echt werken.",
      sv: "3D-röntgenanalyser av ingenjörskonst som visar hur maskiner, motorer och modern teknik faktiskt fungerar.",
      vi: "Phân tích kỹ thuật 3D X-quang cho thấy cách máy móc, động cơ và công nghệ hiện đại thực sự hoạt động.",
      th: "เจาะลึกวิศวกรรม 3D เอ็กซเรย์ แสดงให้เห็นว่าเครื่องจักร เครื่องยนต์ และเทคโนโลยีสมัยใหม่ทำงานอย่างไร",
      uk: "3D-рентген інженерні розбори: як насправді працюють машини, двигуни, замки та сучасні технології.",
      ro: "Analize de inginerie 3D cu raze X care arată cum funcționează cu adevărat mașinile, motoarele și tehnologia modernă.",
      cs: "3D rentgenové inženýrské rozbory ukazující, jak skutečně fungují stroje, motory a moderní technologie.",
      el: "Τρισδιάστατες αναλύσεις μηχανικής με ακτίνες Χ που δείχνουν πώς λειτουργούν πραγματικά οι μηχανές και η τεχνολογία.",
      hu: "3D röntgen mérnöki elemzések arról, hogyan működnek valójában a gépek, motorok és modern technológiák.",
      ms: "Pecahan kejuruteraan 3D X-Ray yang menunjukkan cara sebenar mesin, enjin dan teknologi moden berfungsi.",
      fil: "Mga 3D X-Ray engineering breakdown na nagpapakita kung paano talaga gumagana ang mga makina at modernong teknolohiya.",
      bn: "3D এক্স-রে ইঞ্জিনিয়ারিং বিশ্লেষণ যা দেখায় যন্ত্র, ইঞ্জিন এবং আধুনিক প্রযুক্তি কীভাবে কাজ করে।",
    },
  },
  wealth: {
    enTitle: "Wealth Mechanics",
    enDesc: "3D visual financial math: compound interest, inflation, investing, taxes, and hidden money traps explained clearly.",
    local: {
      tr: "3D görsel finans matematiği: bileşik faiz, enflasyon, yatırım, vergiler ve gizli para tuzakları net analizlerle.",
      es: "Matemáticas financieras visuales en 3D: interés compuesto, inflación, inversión, impuestos y trampas del dinero.",
      pt: "Matemática financeira visual em 3D: juros compostos, inflação, investimentos, impostos e armadilhas financeiras.",
      de: "Visuelle 3D-Finanzmathematik: Zinseszins, Inflation, Investieren, Steuern und versteckte Geldfallen klar erklärt.",
      fr: "Mathématiques financières visuelles en 3D : intérêts composés, inflation, investissement, impôts et pièges financiers.",
      it: "Matematica finanziaria visiva in 3D: interesse composto, inflazione, investimenti, tasse e trappole del denaro.",
      ru: "3D визуальная финансовая математика: сложный процент, инфляция, инвестиции, налоги и скрытые денежные ловушки.",
      ar: "رياضيات مالية بصرية ثلاثية الأبعاد: الفائدة المركبة، التضخم، الاستثمار، الضرائب وفخاخ المال الخفية بوضوح.",
      hi: "3D विजुअल फाइनेंशियल मैथ: कंपाउंड इंटरेस्ट, महंगाई, निवेश, टैक्स और पैसे के छिपे जाल की सरल व्याख्या।",
      id: "Matematika keuangan visual 3D: bunga majemuk, inflasi, investasi, pajak, dan jebakan uang tersembunyi.",
      ja: "3Dビジュアル金融数学：複利、インフレ、投資、税金、隠れたお金の罠を分かりやすく解説します。",
      ko: "3D 시각 금융 수학: 복리, 인플레이션, 투자, 세금, 숨겨진 돈의 함정을 명확하게 풀어드립니다.",
      "zh-Hans": "3D可视化金融数学：清晰拆解复利、通胀、投资、税务与隐藏的财富陷阱。",
      "zh-Hant": "3D視覺化金融數學：清晰拆解複利、通膨、投資、稅務與隱藏的財富陷阱。",
      pl: "Wizualna matematyka finansowa 3D: procent składany, inflacja, inwestowanie, podatki i ukryte pułapki finansowe.",
      nl: "3D visuele financiële wiskunde: samengestelde rente, inflatie, beleggen, belastingen en verborgen geldvalkuilen.",
      sv: "3D-visuell finansmatematik: ränta-på-ränta, inflation, investeringar, skatter och dolda pengafällor.",
      vi: "Toán tài chính trực quan 3D: lãi kép, lạm phát, đầu tư, thuế và những cái bẫy tiền bạc ẩn giấu.",
      th: "คณิตศาสตร์การเงิน 3D แบบภาพ: ดอกเบี้ยทบต้น เงินเฟ้อ การลงทุน ภาษี และกับดักการเงินที่ซ่อนอยู่",
      uk: "3D візуальна фінансова математика: складний відсоток, інфляція, інвестиції, податки та приховані грошові пастки.",
      ro: "Matematică financiară vizuală 3D: dobânda compusă, inflația, investițiile, taxele și capcanele ascunse ale banilor.",
      cs: "3D vizuální finanční matematika: složené úročení, inflace, investování, daně a skryté finanční pasti.",
      el: "Οπτικά οικονομικά μαθηματικά 3D: ανατοκισμός, πληθωρισμός, επενδύσεις, φόροι και κρυφές παγίδες χρημάτων.",
      hu: "3D vizuális pénzügyi matematika: kamatos kamat, infláció, befektetés, adók és rejtett pénzügyi csapdák.",
      ms: "Matematik kewangan visual 3D: faedah kompaun, inflasi, pelaburan, cukai dan perangkap wang tersembunyi.",
      fil: "3D visual financial math: compound interest, inflation, pag-iinvest, buwis, at mga nakatagong money trap.",
      bn: "3D ভিজ্যুয়াল ফিন্যান্সিয়াল ম্যাথ: চক্রবৃদ্ধি সুদ, মুদ্রাস্ফীতি, বিনিয়োগ, কর এবং গোপন আর্থিক ফাঁদ।",
    },
  },
  bio: {
    enTitle: "Bio Mechanics",
    enDesc: "3D human body cutaways & medical science: see what really happens inside your brain, heart, muscles, and cells.",
    local: {
      tr: "3D insan vücudu kesitleri ve tıp bilimi: beyninizin, kalbinizin, kaslarınızın ve hücrelerinizin içinde neler olduğunu görün.",
      es: "Cortes 3D del cuerpo humano y ciencia médica: descubre qué ocurre realmente en tu cerebro, corazón, músculos y células.",
      pt: "Cortes 3D do corpo humano e ciência médica: veja o que realmente acontece no seu cérebro, coração, músculos e células.",
      de: "3D-Anatomie & Medizinwissenschaft: Sieh, was wirklich in deinem Gehirn, Herzen, Muskeln und Zellen passiert.",
      fr: "Coupes 3D du corps humain et science médicale : voyez ce qui se passe vraiment dans votre cerveau, cœur et cellules.",
      it: "Sezioni 3D del corpo umano e scienza medica: scopri cosa succede davvero nel cervello, cuore, muscoli e cellule.",
      ru: "3D-анатомия и медицинская наука: смотрите, что на самом деле происходит в мозге, сердце, мышцах и клетках.",
      ar: "مقاطع ثلاثية الأبعاد لجسم الإنسان والعلوم الطبية: شاهد ما يحدث فعليًا داخل دماغك وقلبك وعضلاتك وخلاياك.",
      hi: "3D मानव शरीर एनाटॉमी और मेडिकल साइंस: देखें आपके दिमाग, दिल, मांसपेशियों और कोशिकाओं के अंदर क्या होता है।",
      id: "Potongan 3D tubuh manusia & sains medis: lihat apa yang sebenarnya terjadi di otak, jantung, otot, dan sel Anda.",
      ja: "3D人体構造と医学サイエンス：脳・心臓・筋肉・細胞の中で実際に何が起きているのかを視覚化します。",
      ko: "3D 인체 단면과 의학 과학: 뇌, 심장, 근육, 세포 속에서 실제로 벌어지는 일을 생생하게 보여드립니다.",
      "zh-Hans": "3D人体解剖与医学科学：直观呈现大脑、心脏、肌肉与细胞内部正在发生的真实变化。",
      "zh-Hant": "3D人體解剖與醫學科學：直觀呈現大腦、心臟、肌肉與細胞內部正在發生的真實變化。",
      pl: "Przekroje 3D ludzkiego ciała i medycyna: zobacz, co naprawdę dzieje się w mózgu, sercu, mięśniach i komórkach.",
      nl: "3D-anatomie en medische wetenschap: zie wat er echt gebeurt in je hersenen, hart, spieren en cellen.",
      sv: "3D-anatomi och medicinsk vetenskap: se vad som verkligen händer i din hjärna, hjärta, muskler och celler.",
      vi: "Giải phẫu cơ thể người 3D & khoa học y tế: xem điều gì thực sự xảy ra bên trong não, tim, cơ bắp và tế bào.",
      th: "ภาพตัดขวางร่างกายมนุษย์ 3D และวิทยาศาสตร์การแพทย์: ดูสิ่งที่เกิดขึ้นจริงในสมอง หัวใจ กล้ามเนื้อ และเซลล์",
      uk: "3D-анатомія та медична наука: дивіться, що насправді відбувається в мозку, серці, м'язах і клітинах.",
      ro: "Secțiuni 3D ale corpului uman și știință medicală: vezi ce se întâmplă cu adevărat în creier, inimă, mușchi și celule.",
      cs: "3D řezy lidským tělem a medicína: podívejte se, co se skutečně děje v mozku, srdci, svalech a buňkách.",
      el: "Τρισδιάστατες τομές ανθρώπινου σώματος & ιατρική επιστήμη: δείτε τι συμβαίνει στον εγκέφαλο, την καρδιά και τα κύτταρα.",
      hu: "3D emberi testmetszetek és orvostudomány: nézd meg, mi történik valójában az agyadban, szívedben és sejtjeidben.",
      ms: "Keratan 3D tubuh manusia & sains perubatan: lihat apa yang berlaku di dalam otak, jantung, otot dan sel anda.",
      fil: "3D human body cutaways at medical science: tingnan ang totoong nangyayari sa utak, puso, kalamnan, at mga selula mo.",
      bn: "3D মানবদেহ অ্যানাটমি ও মেডিকেল সায়েন্স: দেখুন আপনার মস্তিষ্ক, হৃদপিণ্ড, পেশী এবং কোষের ভেতরে কী ঘটে।",
    },
  },
};

export function buildChannelLocalizations(channel: NetworkChannelId): {
  defaultTitle: string;
  defaultDescription: string;
  localizations: YouTubeLocalizationsMap;
} {
  const cfg = CHANNEL_BIO_TEMPLATES[channel];
  const localizations: YouTubeLocalizationsMap = {};
  for (const lang of YOUTUBE_LOCALIZATION_LANGS) {
    localizations[lang] = {
      title: cfg.enTitle,
      description: cfg.local[lang],
    };
  }
  return {
    defaultTitle: cfg.enTitle,
    defaultDescription: cfg.enDesc,
    localizations,
  };
}
