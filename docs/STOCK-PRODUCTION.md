# 3D Short Stok Üretimi — Otomatik Çalışma Kılavuzu

> Zamanlanmış görev her ~8 saatte bir taze bir oturum başlatır ve bu dosyayı izler.
> Hedef: her kanalda yayınlanmamış **3D** Short stoğu ≥ 6 (günde 2 tüketim → 3 günlük tampon).
> Konu listesi: `docs/STOCK-BACKLOG.md`. Kanal kuralları: `CLAUDE.md`.

## 0. Hazırlık
1. `git fetch origin main && git checkout -B claude/stock-$(date -u +%Y%m%d-%H%M) origin/main`
2. `npm ci` (node_modules yoksa).
3. Stok: `npx tsx tools/stock/stock.mts`
   - Bu çalışmada **her kanal için 1 sahne** üret (toplam 4).
   - Bir kanalın `threeD` değeri ≥ 9 ise o kanalı atla.
   - Bir kanalın `threeD` değeri **3'ün altındaysa** (0, 1 veya 2) o kanala **2** sahne üret (sahip kararı 2026-12-18: kanallar 8 saatte ~2 video yayınlıyor, tur başına 1 sahne stoku yerinde saydırıyor). Vakit yetmezse öncelik sırası: wealth/bio (2D yedekleri yok), sonra physics/explainer.
4. **İzleyici geri bildirimi (yeni sahneden ÖNCE):** `npx tsx tools/stock/comments.mts`
   - `docs/LESSONS.md` başındaki sınıflamayı uygula (HATA / EKSİK / İSTEK / GÜRÜLTÜ).
   - HATA ve EKSİK yorumlarının sahnesini bu çalışmada düzelt (yeniden yayın yok; sahne bir dahaki render'da doğru çıkar).
   - Dersleri ve işlenen yorum kimliklerini (`processed:` satırı) `docs/LESSONS.md`'ye yaz; yeni bir kural çıktıysa §2/§3'e ekle.
   - İSTEK yorumlarını `docs/STOCK-BACKLOG.md`'ye konu olarak ekle.
5. Konuları `docs/STOCK-BACKLOG.md` içinden kanal başına **ilk işaretlenmemiş** maddeden seç.
   - Aynı commit'te o maddeyi `- [x]` yap ve sonuna job id'yi yaz.
   - Liste azaldıysa (kanal başına < 5 madde kaldıysa) aynı biçimde 10 yeni, doğrulanabilir konu ekle.

## 1. Kanal sözleşmeleri (birebir uy — referans dosyayı aç ve aynı API'yi kullan)

### Wealth / Bio (expansion)
- **Sahne:** `niches/expansion/<id>.html`
  - Referanslar: `niches/expansion/wealth-tax-refund-invested.html`, `niches/expansion/bio-too-much-water.html`.
- **API:**
  - `getScript()` 6 satır `{id,text,caption}` döndürür: hook (soru, "You/Your") → loop ("Watch …") → 3 açıklama → verdict ("Comment WORD …").
  - Diğerleri: `getEvents`, `initScene(cfg{width,height,fps,duration,lines})`, `renderFrame(t)`, `init`, `renderBatch(startFrame,count)` (base64 jpeg), `window.ready=true`.
  - `getLine(id, idx)` eşit segment yedeğine düşer.
  - Script `type="module" data-engine="three"` olmalı ve `</script>` ile kapanmalı.
- **Kit:** `https://local.shorts/ylabs-3d-kit.js`
  - Fonksiyonlar: `createStudioStage`, `createMaterials`, `addXrayEdges`, `drawStudioHud`, `clamp`, `lerp`, `smooth`, `microShake`.
  - Malzemeler: steel, darkMetal, gold, emerald, crimson, bioGreen, copper, primary, accent, xrayGlass; fonksiyonlar `glow(color,int)` ve `glass(hex,opacity)` (`glass.clone()` YOK — şeffaf kopya için `mats.xrayGlass.clone()`).
  - `mats.glow()` ve `new THREE.*Material` **yalnızca build sırasında** oluşturulur, her karede asla.
- **Katalog:** `src/catalog-expansion.ts` → `EXPANSION_JOBS`. Kanalın bölüm başına, "Batch 3" yorumunun hemen altına ekle; yayın sırası dizi sırasıdır.
  - Wealth: `categoryId: "27"`; açıklama sonu `(Educational math visualization only — not financial advice.)`.
  - Bio: `categoryId: "28"`; açıklama sonu `(Educational biology visualization only — not medical advice.)`.
  - Başlık ≤ 50 karakter, hashtag yok. Açıklama `#shorts …` ile biter.

### Clear Mechanics (explainer)
- **Sahne:** `niches/how-it-works/episodes/<episode>.html`
  - Referanslar: `gas-in-diesel.html`, `elevator-cables-snap.html`.
  - API expansion ile aynı. `channel: 'explainer'`, HUD alt başlığı "… · SIMPLIFIED MODEL".
- **Katalog:** `src/catalog.ts` → `PINNED_JOBS`. Explainer bloklarının sonuna `{ id: "explainer-<episode>", channel: "explainer", episode, title, description, tags, categoryId: "27" }` ekle.
  - Sabitlenmiş işler 2D sıradan önce yayınlanır.
  - Açıklama "Simplified educational model." içerir.

### Kinetic Lab (physics)
- **Sahne:** `niches/<niche>/scene.html`
  - Referanslar: `niches/falling-elevator-jump/scene.html`, `niches/cannon-fire-vs-drop/scene.html`.
  - **Farklı sözleşme:** `render.ts` anlatımı tek ses izi olarak ekler ve kelime altyazısı koymaz, bu yüzden sahne altyazıyı kendisi çizer (`drawCaption`, `CAPS` listesi).
  - API: `window.init(cfg)` (cfg.hook, duration|seconds), `initScene = init`, `renderFrame(t)`, `renderBatch`, `getEvents`, `ready`.
- **Zamanlama:** Anlatıyı 6 cümle olarak yaz ve `npx tsx tools/stock/beats.mts '[...]'` ile ölç.
  - Dönen `starts` değerlerini sahnedeki `const B = {…}` içine yaz.
  - Toplam 28–32 s olmalı; uzunsa kısalt ve tekrar ölç.
- **Kayıt** (`src/catalog.ts`, dördü birden):
  - `PhysicsNiche` union'ı
  - `PHYSICS_LABELS`
  - `PHYSICS_CTAS`
  - niş hooks/narrations kaydı (`"penny-drop-tower": {` bloğunun yanına)
- **Sabitlenmiş iş:** `PINNED_JOBS` içine `{ id: "<niche>-seed<NNN>", channel:"physics", niche, seed, seconds, hook, narration, title, description, tags, categoryId:"28" }`.
  - `narration`, ölçülen 6 cümlenin boşlukla birleşimiyle **birebir aynı** olmalı.
  - `seconds` = beats çıktısındaki `seconds`.
  - Seed'ler artan ve benzersiz olmalı (son kullanılan + 1).

## 2. İçerik kuralları
- Her sayı doğrulanabilir olmalı. Hesabı kendin yap (python), kaynağı sahnenin başındaki HTML yorumuna yaz. Varsayım varsa ekranda "ASSUMED x%" / "SIMPLIFIED MODEL" yazsın.
- **Kare 0'da hareket** olmalı (düşen/dönen/akan bir şey) ve hook bir soru olmalı.
  - Her 3–5 saniyede görsel bir durum değişikliği olmalı.
  - Konuşulan cümleler ≤ 15 kelime civarı tutulur.
  - Son satır tek kelimelik yorum çağrısıdır.
- **Yasak:**
  - Silah/mermi görseli (top/gülle kullan)
  - AI danışman/doktor personası
  - Teşhis/tedavi tavsiyesi (bio yalnızca "see a doctor" diyebilir)
  - Yatırım ürünü önerisi
  - Gerçek kişi/marka taklidi
  - Bir oyunun veya bilinen bir IP'nin kopyası
- **İdealleştirme ekranda da yazılır** (`LESSONS.md` D2): hava/sürtünme/eğrilik yok sayılıyorsa altyazı veya HUD bunu söyler
  ve gerçek dünyadaki farkın yönü tek cümleyle verilir. "Tam aynı / sıfır / asla" yalnızca gerçekten kesinse.
- **Fiziksel olarak mümkün görsel** (`LESSONS.md` D1): parçalar birbirinin içinden geçmez. Kavrayan dişliler aynı diş
  adımını (r/n) paylaşır, merkez uzaklığı r1 + r2'dir ve faz hesaplanır (bkz. `meshAngle` gear-ratios sahnesinde).
  Ölçek etiketleri çizilenle aynıdır (çizilen 25 diş ise "50T" yazılmaz).
- **Gösterilmeyen alt sistem ekranda söylenir** (`LESSONS.md` D9): izleyicinin bildiği büyük bir parça (ABS, servo, şanzıman…)
  sahneden çıkarıldıysa HUD/altyazı "X NOT SHOWN" der. Mekanizma cümlesinde önce kuvvet/neden, sonra enerji dönüşümü (D8).
- **"AI" hissini azalt** (`LESSONS.md` D3): somut sayı + kaynak (yıl/kurum), şablon dolgu cümlesi yok.
- Konular daha önce yayınlananları tekrar etmemeli. `tools/stock/titlecheck.mts` her yeni iş için `OK` vermeli (Jaccard < 0.5, ≤ 50 karakter, 3D kapısı true).

## 3. Kalite kapısı (atlanamaz)
1. Her sahne için şunu çalıştır:

   ```bash
   npx tsx tools/stock/snap.mts <scene> out/snap/<id> --duration 33 --times 0.3,5,10,15,20,25,31
   ```

   Physics sahnelerinde ölçülen `B{}` zamanlarının her birinin +1 s sonrasını kullan.
   Durum tutan simülasyon sahnelerinde (2D fizik simleri, uzun video sahneleri) `--sequential` ekle; yoksa kareler yanıltıcı olur.
   - `ERRORS: none` olmalı.
   - `out/snap/<id>-sheet.png` dosyasını **Read ile aç ve gerçekten bak**:
     - Ana nesne kadrajda ve okunur mu? (Dikey 9:16, kamera mesafesi genelde 7–12 birim.)
     - HUD/altyazı ile çakışma var mı?
     - Boş veya siyah kare var mı?
     - Anlatımla görsel uyumlu mu?
     - Temas eden parçalar (dişli, piston, kablo, top–zemin) iç içe mi geçiyor? Şüphedeysen temas anını ayrıca çek ve kırp.
     - Ekrandaki kesin iddialar, varsayımları (no air / simplified) ile birlikte mi?
   - Sorun varsa düzelt ve tekrar çek. En az bir düzeltme turu beklenir.
2. `npx tsx tools/stock/titlecheck.mts <yeni job id'leri>` → hepsi `OK`.
3. `npm run typecheck && npm test` → temiz.

## 4. Yayına alma
1. Commit mesajı şöyle olmalı:
   - İlk satır: `feat(stock): <kanallar> — <konu listesi>`
   - Son satırlar: zamanlanmış görev isteminde verilen attribution satırları.
   - Model adı/kimliği yazma.
2. `git push -u origin <branch>`
   - Force push yok. Reddedilirse yeni bir branch adı kullan.
3. PR'ı yalnızca `gh api` REST ile aç (`gh pr` çalışmaz):

   ```bash
   gh api repos/Dogukanyuksel/shorts-factory/pulls -f title=… -f head=<branch> -f base=main -f body=…
   ```

4. CI'yi `gh api repos/Dogukanyuksel/shorts-factory/commits/<sha>/check-runs` ile bekle.
   - `success` ise şununla merge et:

     ```bash
     gh api -X PUT repos/Dogukanyuksel/shorts-factory/pulls/<n>/merge -f merge_method=squash
     ```

   - Başarısızsa logu oku, düzelt, tekrar push et. Testi atlama/devre dışı bırakma.
   - Merge çakışmasında `origin/main`'den yeni branch aç, değişiklikleri yeniden uygula.
5. Son rapor (Türkçe, kısa):
   - Hangi kanala hangi konu eklendi.
   - Stok önce → sonra.
   - PR linki.
   - Varsa engel.
