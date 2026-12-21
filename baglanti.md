# Y-LABS OS (`shorts-factory`) — Bağlantılar, Yayın Kanalları ve Anahtar Envanteri

> **Güvenlik Notu:** Bu dosyada yalnızca bağlantı adresleri, otomasyon takvimi ve GitHub Actions `secret` / ortam değişkeni **isimleri** yer alır; hiçbir gizli anahtar değeri içermez.  
> **Repo:** `https://github.com/Dogukanyuksel/shorts-factory`

---

## 1. İçerik Çıkartılan Kanallar (4 YouTube + 4 Instagram)

| Kanal ID | Marka | YouTube (Shorts + 16:9 Long-Form) | Instagram (Reels) | Ana Ses / Act-2 Co-Host |
| :--- | :--- | :--- | :--- | :--- |
| `physics` | **Kinetic Lab HQ** | [youtube.com/@kineticlabshorts](https://www.youtube.com/@kineticlabshorts) | [@kineticlab.motion](https://instagram.com/kineticlab.motion) | `am_fenrir` / `af_nova` |
| `explainer` | **Clear Mechanics** | [youtube.com/@clearmechanicsshorts](https://www.youtube.com/@clearmechanicsshorts) | [@clearmechanics.lab](https://instagram.com/clearmechanics.lab) | `am_michael` / `af_sarah` |
| `wealth` | **Wealth Mechanics** | [youtube.com/@wealthmechanicsshorts](https://www.youtube.com/@wealthmechanicsshorts) | [@wealthmechanics.hq](https://instagram.com/wealthmechanics.hq) | `af_bella` / `am_adam` |
| `bio` | **Bio Mechanics** | [youtube.com/@biomechanicshq](https://www.youtube.com/@biomechanicshq) | [@biomechanics.hq](https://instagram.com/biomechanics.hq) | `af_heart` / `am_eric` |

- **Facebook Reels:** Varsayılan olarak **kapalı** (`ENABLE_FACEBOOK_REELS=false`).
- **Telegram:** Tek konsolide 4-kanal yayın özeti, 6 saatlik YT+IG performans raporu ve boş kuyruk/hata alarmları (`api.telegram.org`).

---

## 2. Otomatik Yayın ve Operasyon Takvimi (GitHub Actions)

| Workflow | Zamanlama (UTC) | Görev |
| :--- | :--- | :--- |
| `auto-publish-physics.yml` | `7 14,19 * * *` | Kinetic Lab HQ Shorts (YT + IG Reels, günde 2x) |
| `auto-publish-wealth.yml` | `17 14,19 * * *` | Wealth Mechanics Shorts (YT + IG Reels, günde 2x) |
| `auto-publish-explainer.yml` | `37 14,19 * * *` | Clear Mechanics Shorts (YT + IG Reels, günde 2x) |
| `auto-publish-bio.yml` | `47 14,19 * * *` | Bio Mechanics Shorts (YT + IG Reels, günde 2x) |
| `auto-publish-longform.yml` | `15 14 */2 * *` ve `15 15 2-30/2 * *` | Physics & Explainer 16:9 Long-Form (2 günde 1) |
| `publish-longform-expansion.yml` | `30 16 */2 * *` ve `30 17 2-30/2 * *` | Wealth & Bio 16:9 Deep Dive (2 günde 1) |
| `holiday-master.yml` | `13 2 * * *` | Sezonluk 1 saatlik 3D Holiday Master (30 Kas – 6 Oca) |
| `engagement.yml` | `23 */2 * * *` | YT & IG yorumlarına organik yanıt (2 saatte bir) |
| `telegram-monitor.yml` | `15 */6 * * *` | 6 saatlik YT & IG Telegram raporu + YPP geri sayımı |
| `channel-director.yml` | `20 */6 * * *` | 6 saatlik otonom kalite & büyüme denetimi |
| `watchdog.yml` | `*/10 * * * *` | Yayın takvimi & aksama kontrolü (10 dk'da bir) |
| `weekly-analytics.yml` | `0 18 * * 0` | Haftalık YouTube Analytics raporu (Pazar) |
| `ci.yml` | Push / PR | TypeScript kontrolü ve testler |

---

## 3. GitHub Actions Secrets (Aktif Anahtarlar)

### YouTube API & OAuth 2.0 (`googleapis.com`, `oauth2.googleapis.com`, `youtubeanalytics.googleapis.com`)
| Secret Adı | Durum | Kullanım Amacı |
| :--- | :--- | :--- |
| `YOUTUBE_API_KEY` | ✅ Tanımlı | YouTube Data API genel sorgular / istatistik |
| `YOUTUBE_CLIENT_ID` | ✅ Tanımlı | OAuth Client ID (`physics` & `explainer`) |
| `YOUTUBE_CLIENT_SECRET` | ✅ Tanımlı | OAuth Client Secret (`physics` & `explainer`) |
| `YOUTUBE_CLIENT_ID_EXPANSION` | ✅ Tanımlı | OAuth Client ID (`wealth` & `bio`) |
| `YOUTUBE_CLIENT_SECRET_EXPANSION` | ✅ Tanımlı | OAuth Client Secret (`wealth` & `bio`) |
| `YOUTUBE_REFRESH_TOKEN_PHYSICS` | ✅ Tanımlı | Kinetic Lab HQ kanal erişim tokenı |
| `YOUTUBE_REFRESH_TOKEN_EXPLAINER` | ✅ Tanımlı | Clear Mechanics kanal erişim tokenı |
| `YOUTUBE_REFRESH_TOKEN_WEALTH` | ✅ Tanımlı | Wealth Mechanics kanal erişim tokenı |
| `YOUTUBE_REFRESH_TOKEN_BIO` | ✅ Tanımlı | Bio Mechanics kanal erişim tokenı |

### Instagram / Meta Graph API (`graph.facebook.com`, `rupload.facebook.com`)
| Secret Adı | Durum | Kullanım Amacı |
| :--- | :--- | :--- |
| `META_ACCESS_TOKEN` | ✅ Tanımlı | IG Reels yayın & yorum tokenı (`physics` & `explainer` varsayılanı) |
| `META_ACCESS_TOKEN_WEALTH` | ✅ Tanımlı | Wealth Mechanics IG tokenı |
| `ETA_ACCESS_TOKEN_BIO` | ✅ Tanımlı | Bio Mechanics IG tokenı *(Not: `META_ACCESS_TOKEN_BIO` yerine `ETA_` yazımıyla kayıtlı; workflow'lar bunu destekliyor)* |
| `IG_USER_ID_PHYSICS` | ✅ Tanımlı | `@kineticlab.motion` IG Business Account ID |
| `IG_USER_ID_EXPLAINER` | ✅ Tanımlı | `@clearmechanics.lab` IG Business Account ID |
| `IG_USER_ID_WEALTH` | ✅ Tanımlı | `@wealthmechanics.hq` IG Business Account ID |
| `IG_USER_ID_BIO` | ✅ Tanımlı | `@biomechanics.hq` IG Business Account ID |

### Telegram (`api.telegram.org`)
| Secret Adı | Durum | Kullanım Amacı |
| :--- | :--- | :--- |
| `TELEGRAM_BOT_TOKEN` | ✅ Tanımlı | Rapor, digest ve alarm bot tokenı |
| `TELEGRAM_CHAT_ID` | ✅ Tanımlı | Ana Telegram sohbet/grup ID |

---

## 4. Opsiyonel Secret ve Repo Değişkenleri (Şu An Tanımlı Değil)

- **Opsiyonel Secrets:**
  - `GEMINI_API_KEY`: 28 dil YouTube çevirisi ve Long-Form `.srt` altyazı çevirisi için Gemini Flash (tanımlı değilse 28 dil başlık/açıklama anahtarsız Google Translate ile otomatik çalışır).
  - `OPENAI_API_KEY`: Opsiyonel TTS override (tanımlı değil; yerel ücretsiz **Kokoro-82M** kullanılıyor).
  - `TELEGRAM_CHAT_ID_YOUTUBE` / `TELEGRAM_CHAT_ID_INSTAGRAM`: YT ve IG bildirimlerini ayrı sohbetlere bölmek için (boşsa `TELEGRAM_CHAT_ID` kullanılır).
  - `META_ACCESS_TOKEN_PHYSICS`, `META_ACCESS_TOKEN_EXPLAINER`, `META_ACCESS_TOKEN_BIO`: Kanal bazlı Meta token override.
  - `YOUTUBE_CLIENT_ID_{PHYSICS,EXPLAINER,WEALTH,BIO}` & `YOUTUBE_CLIENT_SECRET_{...}`: Kanal bazlı OAuth client override.
  - `GITHUB_TOKEN`: GitHub Actions tarafından otomatik sağlanır (`state/` güncellemeleri ve workflow kontrolü).
- **Repo Variables (`vars.*` — şu an varsayılan değerlerde):**
  - `HOLIDAY_MODE`, `HOLIDAY_SHORTS_PER_DAY`, `HOLIDAY_CHANNELS`
  - `NAME_GAME_MODE`, `NAME_GAME_PER_DAY`

---

## 5. Harici Servis ve Altyapı Bağlantıları

- **TTS (Seslendirme):** Birincil **Kokoro-82M** (`kokoro-js`, lokal önbellek `~/.cache/kokoro-82m`, \$0/ay) → Yedek: `https://haber.yukselmedya.com` → Opsiyonel: `https://api.openai.com` (`espeak-ng` üretimde yasaklı).
- **Render Motoru:** Headless Chromium + Three.js WebGL PBR (sıfır harici CDN bağımlılığı) + FFmpeg (`1440×2560` YT Shorts, `1080×1920` IG Reels, `1920×1080` Long-Form).
- **Kanal Kilidi (`src/channel-guard.ts`):** Yükleme öncesi OAuth tokenının gerçekten hedef YouTube kanalına ait olduğunu doğrular.
- **Durum & Kuyruk Kaydı:** Tüm yayın logları, kuyruklar ve analitik özetleri Git içindeki `state/` klasöründe tutulur.
