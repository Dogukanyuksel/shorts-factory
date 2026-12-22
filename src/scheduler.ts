/**
 * GÜVENİLİR ZAMANLAYICI (Dispatcher / Watchdog)
 *
 * GitHub'ın `schedule` tetikleyicisi "en iyi çaba"dır: yoğun saatlerde saatlerce gecikir ya da hiç çalışmaz.
 * Bu script, yayın takvimini kendisi tutar ve her çalıştığında:
 *   1) Saati gelmiş ama hiç çalışmamış bir iş varsa → hemen workflow_dispatch ile başlatır
 *   2) Saati gelmiş, çalışmış ama başarısız olmuşsa → 1 kez yeniden dener
 * Kendisi 10 dakikada bir + her workflow bittiğinde tetiklenir; bunlardan TEK BİRİNİN gelmesi tüm
 * kaçırılan işleri telafi etmeye yeter. Çift yayın olmaz: publish script'leri yayın aralığı korumasına uyar.
 */

export type SlotDef = {
  key: string;
  workflow: string;
  /** UTC saat:dakika listesi */
  times: Array<[number, number]>;
  /** Kaçırılan bir slot ne kadar geriye kadar telafi edilir (dakika) */
  lookbackMin: number;
  inputs?: Record<string, string>;
  /** Aynı workflow birden çok slot türü çalıştırıyorsa (long-form), run başlığıyla ayırt et */
  titleFilter?: RegExp;
  // 2 günde 1 çalışan slotlar: "odd" = ayın tek günleri (cron gün alanı: yıldız/2), "even" = çift günleri (cron "2-30/2")
  days?: "odd" | "even";
};

/** Slot bu UTC gününde çalışır mı? (cron'daki tek/çift gün kuralıyla birebir) */
export function slotRunsOnDay(slot: SlotDef, d: Date): boolean {
  if (!slot.days) return true;
  const dom = d.getUTCDate();
  return slot.days === "odd" ? dom % 2 === 1 : dom % 2 === 0 && dom <= 30;
}

const everyTwoHours: Array<[number, number]> = Array.from({ length: 12 }, (_, i) => [i * 2, 23] as [number, number]);

export const SLOTS: SlotDef[] = [
  // Altın Denge (100% ABD Prime Time): günde 2 Short/kanal (09:xx & 14:xx New York / 06:xx & 11:xx LA)
  { key: "physics-shorts", workflow: "auto-publish-physics.yml", times: [[14, 7], [19, 7]], lookbackMin: 240 },
  { key: "explainer-shorts", workflow: "auto-publish-explainer.yml", times: [[14, 37], [19, 37]], lookbackMin: 240 },
  // 4 kanallı ağ: Wealth & Bio shorts (cron ile birebir)
  { key: "wealth-shorts", workflow: "auto-publish-wealth.yml", times: [[14, 17], [19, 17]], lookbackMin: 240 },
  { key: "bio-shorts", workflow: "auto-publish-bio.yml", times: [[14, 47], [19, 47]], lookbackMin: 240 },
  {
    key: "longform-explainer",
    workflow: "auto-publish-longform.yml",
    days: "odd",
    times: [[14, 15]],
    lookbackMin: 360,
    inputs: { channel: "explainer" },
    titleFilter: /Long-Form (explainer|both)/,
  },
  {
    key: "longform-physics",
    workflow: "auto-publish-longform.yml",
    days: "even",
    times: [[15, 15]],
    lookbackMin: 360,
    inputs: { channel: "physics" },
    titleFilter: /Long-Form (physics|both)/,
  },
  {
    key: "longform-wealth",
    workflow: "publish-longform-expansion.yml",
    days: "odd",
    times: [[16, 30]],
    lookbackMin: 360,
    inputs: { channel: "wealth" },
    titleFilter: /Long-Form Expansion wealth/,
  },
  {
    key: "longform-bio",
    workflow: "publish-longform-expansion.yml",
    days: "even",
    times: [[17, 30]],
    lookbackMin: 360,
    inputs: { channel: "bio" },
    titleFilter: /Long-Form Expansion bio/,
  },
  { key: "engagement", workflow: "engagement.yml", times: everyTwoHours, lookbackMin: 110 },
  { key: "telegram-monitor", workflow: "telegram-monitor.yml", times: [[0, 15], [6, 15], [12, 15], [18, 15]], lookbackMin: 300 },
];

/** Slotun `now` anından önceki EN SON gerçekleşme zamanı (lookback içinde değilse null). */
export function latestOccurrence(slot: SlotDef, now: Date): Date | null {
  let best: Date | null = null;
  for (const dayOffset of [0, -1]) {
    for (const [h, m] of slot.times) {
      const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + dayOffset, h, m, 0));
      if (!slotRunsOnDay(slot, d)) continue;
      if (d.getTime() <= now.getTime() && (!best || d > best)) best = d;
    }
  }
  if (!best) return null;
  return now.getTime() - best.getTime() <= slot.lookbackMin * 60_000 ? best : null;
}

/** Herhangi bir slotun `now` sonrasındaki EN YAKIN gerçekleşmesi. */
export function nextOccurrenceAll(slots: SlotDef[], now: Date): { slot: SlotDef; at: Date } | null {
  let best: { slot: SlotDef; at: Date } | null = null;
  for (const slot of slots) {
    for (const dayOffset of [0, 1, 2]) {
      for (const [h, m] of slot.times) {
        const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + dayOffset, h, m, 0));
        if (!slotRunsOnDay(slot, d)) continue;
        if (d.getTime() > now.getTime() && (!best || d < best.at)) best = { slot, at: d };
      }
    }
  }
  return best;
}

export type RunInfo = {
  created_at: string;
  status: string;
  conclusion: string | null;
  display_title: string;
  event: string;
};

/** GitHub 422 "Cannot trigger a 'workflow_dispatch' on a disabled workflow" → slot atlanır, hata sayılmaz. */
export function isDisabledWorkflowError(e: unknown): boolean {
  const msg = e instanceof Error ? e.message : String(e);
  return /\(422\)/.test(msg) && /disabled workflow/i.test(msg);
}

export type Decision = { action: "ok" | "dispatch" | "retry" | "wait"; reason: string };

/**
 * Slot için ne yapılacağına karar verir.
 * - Slot zamanından (2 dk tolerans) sonra oluşturulmuş, filtreye uyan çalışmalar dikkate alınır.
 * - Biri başarılı/devam ediyorsa: ok
 * - Hiç yoksa: dispatch
 * - Hepsi başarısızsa ve 2'den az deneme varsa: retry; yoksa ok (sonsuz döngü yok)
 */
export function decide(slot: SlotDef, occurrence: Date, runs: RunInfo[]): Decision {
  const since = occurrence.getTime() - 2 * 60_000;
  const relevant = runs.filter(
    (r) => Date.parse(r.created_at) >= since && (!slot.titleFilter || slot.titleFilter.test(r.display_title)),
  );
  if (relevant.length === 0) return { action: "dispatch", reason: "slot saati geçti, hiç çalışma yok" };
  if (relevant.some((r) => r.status !== "completed")) return { action: "wait", reason: "çalışma devam ediyor" };
  if (relevant.some((r) => r.conclusion === "success" || r.conclusion === "skipped")) {
    return { action: "ok", reason: "başarılı" };
  }
  if (relevant.length < 2) return { action: "retry", reason: `başarısız (${relevant[0].conclusion}), 1 kez yeniden deneniyor` };
  return { action: "ok", reason: "2 deneme de başarısız, Telegram hata bildirimi zaten gitti" };
}

async function gh<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || "";
  const repo = process.env.GITHUB_REPOSITORY || "";
  const res = await fetch(`https://api.github.com/repos/${repo}/${path}`, {
    ...init,
    headers: {
      ...(token ? { authorization: `Bearer ${token}` } : {}),
      accept: "application/vnd.github+json",
      "x-github-api-version": "2022-11-28",
      ...(init.body ? { "content-type": "application/json" } : {}),
    },
    signal: AbortSignal.timeout(20_000),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`GitHub API ${path} (${res.status}): ${text.slice(0, 200)}`);
  return (text ? JSON.parse(text) : {}) as T;
}

async function checkAll(dryRun: boolean): Promise<string[]> {
  const now = new Date();
  const actions: string[] = [];

  for (const slot of SLOTS) {
    const occ = latestOccurrence(slot, now);
    if (!occ) continue;
    const created = new Date(occ.getTime() - 2 * 60_000).toISOString();
    const json = await gh<{ workflow_runs?: RunInfo[] }>(
      `actions/workflows/${slot.workflow}/runs?per_page=30&created=${encodeURIComponent(`>=${created}`)}`,
    );
    const d = decide(slot, occ, json.workflow_runs || []);
    const label = `${slot.key} @ ${occ.toISOString().slice(11, 16)} UTC`;
    console.log(`[scheduler] ${label}: ${d.action} — ${d.reason}`);
    if ((d.action === "dispatch" || d.action === "retry") && !dryRun) {
      try {
        await gh(`actions/workflows/${slot.workflow}/dispatches`, {
          method: "POST",
          body: JSON.stringify({ ref: "main", ...(slot.inputs ? { inputs: slot.inputs } : {}) }),
        });
      } catch (e) {
        // Elle kapatılmış bir workflow (ör. telegram-monitor) tüm zamanlayıcıyı ve ZİNCİR beklemesini düşürmesin.
        if (isDisabledWorkflowError(e)) {
          console.log(`[scheduler] ${label}: workflow elle kapatılmış, atlanıyor.`);
          continue;
        }
        throw e;
      }
      actions.push(`${d.action === "retry" ? "↻ yeniden denendi" : "▶ başlatıldı"}: ${label}`);
    }
  }

  return actions;
}

/** Sıradaki slota en fazla bu kadar dakika kala bekleyip tam zamanında başlatır (cron'a bağımlılığı kaldırır). */
const MAX_WAIT_MIN = 125;

async function main() {
  const dryRun = process.env.DRY_RUN === "true";
  const actions = await checkAll(dryRun);
  if (actions.length) console.log(`::notice::Zamanlayıcı müdahale etti → ${actions.join(" · ")}`);
  else console.log("✅ [scheduler] Tüm slotlar yolunda.");

  // ZİNCİR: GitHub cron'u gelmese bile bir sonraki slotu kaçırmamak için yakınsa bekle → başlat.
  // Başlatılan iş bitince bu workflow (workflow_run) yeniden tetiklenir ve bir sonrakini bekler.
  if (dryRun || process.env.GITHUB_ACTIONS !== "true") return;
  const next = nextOccurrenceAll(SLOTS, new Date());
  if (!next) return;
  const waitMs = next.at.getTime() - Date.now() + 45_000;
  if (waitMs > MAX_WAIT_MIN * 60_000) {
    console.log(`[scheduler] Sıradaki slot (${next.slot.key} @ ${next.at.toISOString().slice(11, 16)} UTC) uzak, beklenmiyor.`);
    return;
  }
  console.log(`[scheduler] ⏳ ${Math.round(waitMs / 60000)} dk bekleniyor → ${next.slot.key} @ ${next.at.toISOString().slice(11, 16)} UTC`);
  await new Promise((r) => setTimeout(r, Math.max(0, waitMs)));
  const later = await checkAll(false);
  if (later.length) console.log(`::notice::Zamanlayıcı (bekleme sonrası) → ${later.join(" · ")}`);
}

const isDirectRun = process.argv[1]?.endsWith("scheduler.ts") || process.argv[1]?.endsWith("scheduler.js");
if (isDirectRun) {
  main().catch((e) => {
    console.error("[scheduler] HATA:", e);
    process.exit(1);
  });
}
