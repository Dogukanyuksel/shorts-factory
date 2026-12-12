# İzleyici Geri Bildirimi → Dersler

Bu dosya yorumlardan öğrenme döngüsünün hafızasıdır. Akış:

1. `src/engage.ts` (Engagement workflow, ~2 saatte bir) kendi videolarımıza gelen her yorumun metnini, video
   kimliğini ve iş kimliğini `state/comments-inbox.json` dosyasına yazar (kullanıcı adı yazılmaz).
2. Her stok üretim oturumu (`docs/STOCK-PRODUCTION.md` §0) önce `npx tsx tools/stock/comments.mts` çalıştırır.
3. Her yorum sınıflanır: **HATA** (bilgi/görsel yanlış — düzelt), **EKSİK** (idealleştirme/uyarı eksik — ekranda belirt),
   **İSTEK** (konu fikri — `docs/STOCK-BACKLOG.md`'ye ekle), **GÜRÜLTÜ** (övgü, spam, genel tepki — işlem yok).
4. Haklı eleştiri → ilgili sahne düzeltilir, aşağıya ders yazılır, kural `docs/STOCK-PRODUCTION.md` QA kapısına eklenir.
5. İşlenen her yorum kimliği `processed:` satırına yazılır (YouTube için `yt` + iki nokta + yorum kimliği, Instagram için `ig` + iki nokta + kimlik); araç bir dahaki sefere onları göstermez.

Kural: Yorumlara savunmayla değil düzeltmeyle cevap ver. Aynı hata iki kez yorum alıyorsa QA kapısında otomatik kontrol olmalı.

---

## 2026-12-12 — İlk tur (Engagement loglarından, 8–12 Aralık)

### D1 · HATA (görsel) — Dişliler birbirinin içinden geçiyor
- Yorum (Clear Mechanics): "your gears teeth are clipping man"
- Kaynak: `niches/longform-deep-dive/gear-ratios-and-torque-deep-dive.html` (gear-ratios Short'ları buradan kesiliyor).
- Kök neden: çark açıları `-a1 * oran + sabit` ile verilmişti; diş/boşluk fazı hiç hesaplanmamıştı. Fibonacci
  çiftinde ikinci dişlinin profili aynalanmamıştı. Sayısal ölçüm: eski hâlde 54 / 11 / 24 çakışma noktası, düzeltme sonrası 0.
- Düzeltme: `meshAngle()` — aynı diş adımı (r1/n1 = r2/n2), merkez uzaklığı r1 + r2, karşı dişlide boşluk tam
  temas noktasında. Gezegen dişlide taşıyıcı = güneş / 4 (12T-12T-36T), gezegenler taşıyıcı çerçevesinde kavrar.
- Kural → QA: Kavrayan her dişli çifti için aynı modül + faz formülü; snap karelerinde temas noktası yakından kontrol.

### D2 · EKSİK (fizik) — "Havayı yok sayarsak" sadece sesli söylendi
- Yorum (Kinetic Lab, cannon-fire-vs-drop): "Wrong, air slows the shot cannonballs drop"
- Değerlendirme: Kısmen haklı. Gerçek havada ikinci dereceden sürüklenme dikey hareketi de yavaşlatır; ateşlenen gülle
  biraz daha geç iner (MythBusters ~40 ms). Anlatım "ignore air" diyordu ama altyazı "BOTH: ~0.45 S" mutlak gibiydi.
- Düzeltme: altyazı "NO AIR: BOTH ~0.45 S" + "REAL AIR: FIRED ONE A HAIR LATER"; niş anlatım havuzu da uyarılı.
- Kural → QA: İdealleştirilmiş fizik (hava yok, sürtünme yok, düz Dünya) varsa **ekranda** da yazılır ve gerçek
  dünyadaki farkın yönü bir cümleyle söylenir. Kesin "aynı / sıfır / asla" iddiası ancak gerçekten kesinse.

### D3 · GÜRÜLTÜ ama sinyal — "AI" tepkisi
- Yorumlar (Clear Mechanics): "wow ai is wrong what a shocker", "this ai crap needs to stop…"
- Değerlendirme: Video belirsiz, içerik eleştirisi yok; ama "AI" algısı YPP "inauthentic content" riskiyle ilişkili.
- Kural → QA: Anlatım somut sayı + kaynak (yıl, kurum, ölçüm) içerir; şablon kalıplar ("Here's the thing", "mind-blowing")
  yok; görselde fiziksel imkânsızlık (iç içe geçen parçalar, yanlış ölçek etiketi) sıfır. Hata yorumları en hızlı biçimde
  düzeltilir çünkü "AI yanlış" algısını besleyen asıl şey somut hatalardır.

processed: (bu turun yorum kimlikleri logda yoktu; gelen kutusu dolunca bu dört yorum metniyle eşleşenler buraya eklenecek)
