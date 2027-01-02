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

processed: yt:Ugx0tZ8HFnRxdaue2vB4AaABAg, yt:Ugy6eIbdJ5GIneWLMYx4AaABAg, yt:UgymcK_pi8TLFSGCg654AaABAg, yt:UgxG68ayEFR1WjWM1ol4AaABAg

---

## 2026-12-13 — Gelen kutusunun ilk turu

### D5 · HATA (görsel/mantık) — Kırıcı simülasyonu "çalışmıyor" görünüyor
- Yorum (Kinetic Lab, crusher-split-seed118): "Yo bro i dont think it worked"
- Değerlendirme: Haklı. Sıralı render'da toplar kırıcı kamasının içinde değil, menteşenin ÜSTÜNDE yığılıyor (kabın
  dışında); sayaç 37 vuruşta 11,5 milyon gösteriyor (2^37 ile tutarsız); duvar sabit zamanda (%88) kırılıyor.
- Düzeltme: niş `PHYSICS_ROTATION`'dan çıkarıldı (anket seçeneği olarak da önerilmez). Sahne yeniden yazılmadan geri alınmaz.
- Kural → QA: Simülasyon (durum tutan) sahneler `snap.mts --sequential` ile çekilir; kare atlamalı snap yanıltır.
  Sayaç değerleri ekrandaki olayla matematiksel olarak tutarlı olmalı; nesneler kabın dışına taşamaz.

### D6 · HATA (algı) — İllüzyon, sahnenin kendi süsleri yüzünden oluşmuyor
- Yorum (Kinetic Lab, optical-illusions short-3 motion-blindness): "what i see the yellow glow thing even when switched?"
- Kaynak: `niches/longform-deep-dive/optical-illusions-brain-hack-deep-dive.html` (motion_blindness).
- Kök neden: hedeflerin etrafında yanıp sönen kırmızı halka + koyu disk vardı; hedefi her an "tazeleyen" bu geçici
  uyaranlar hareket kaynaklı körlüğü engeller. HUD'da uydurma, sürekli değişen "SUPPRESSION %" vardı.
- Düzeltme: halka ve disk kaldırıldı, sabitleme noktası artık titremiyor, alt yazı "for many viewers" çekinceli,
  uydurma yüzde yerine "GOLD DOTS: ALWAYS ON".
- Kural → QA: İllüzyon sahnesinde illüzyonu bozan süs yok; HUD'da ölçülmemiş canlı yüzde/sayı yok.

### D7 · HATA (görsel) — "Pembe dişli kavramıyor"
- Yorum (Clear Mechanics, explainer-extreme-gear-ratio): "considering the pink gear isn't meshing I'm not sure how the yellow one turned"
- Kaynak: `niches/how-it-works/episodes/extreme-gear-ratio.html`.
- Kök neden: dişliler çapraz bir çizgiye "göz kararı" dizilmişti; merkezler arası boşluk 6–40 px, yani hiçbiri
  temas etmiyordu. Çizilen diş sayıları (8T pinyon → 22T çark) iddia edilen 5:1 oranını da tutmuyordu.
- Düzeltme: gerçek 5:1 kademeli dişli: 8T pinyon → 40T çark, eşit diş adımı, merkez uzaklığı = pinyon + çark adım
  yarıçapı, faz `meshAngle()` ile kilitli; sayısal çakışma kontrolü 0.
- Kural → QA (D1'in genişlemesi): "Birbirini çeviren" her parça gerçekten temas etmeli; çizilen diş sayısı oranı tutmalı.

### İSTEK / GÜRÜLTÜ
- İSTEK (Wealth, wealth-100-after-20-yrs-inflation): "fiyatlar NEDEN artıyor, onu anlatın" → backlog'a tarafsız,
  kaynaklı bir enflasyon mekanizması konusu eklendi (siyasi iddia yok; Fed/BLS tanımları).
- GÜRÜLTÜ: hapşırık "bastırmanın başka yolu var" (kaynaksız), "$100 bill will be the same value…" (belirsiz).

processed: yt:UgwnAHfQNbvO__vPW4l4AaABAg, yt:Ugy2vhkSUEO14EIBPQB4AaABAg, yt:UgysGIgRqzltWsThsQJ4AaABAg, yt:UgzXpSfWJKTOxJUWMvN4AaABAg, yt:UgyHo_UBmFKNwGGgWZ54AaABAg, yt:Ugw3wMECouOFS-v4IXN4AaABAg

### 2026-12-14 · GÜRÜLTÜ (olumlu sinyal)
- GÜRÜLTÜ: "Hic" (Bio, bio-hiccups) — videonun sonundaki "Comment HIC" çağrısına verilmiş yanıt. Hata yok;
  tek kelimelik yorum çağrısının çalıştığını gösteriyor (kural §2 "son satır tek kelimelik yorum çağrısı" korunur).

processed: yt:UgwlkuQCFwG2H9aKh6d4AaABAg

### D8 · EKSİK (ifade) — "Isı amaç değil, yan ürün"
- Yorum (Clear Mechanics, explainer-brake-pedal-hydraulics): "Heat is a biproduct of the friction, not what you want to stop the rotor from moving."
- Kaynak: `niches/how-it-works/episodes/brake-pedal-hydraulics.html` (verdict satırı) + katalog açıklaması.
- Kök neden: "pads … turn motion into heat" fiziksel olarak doğru (enerji korunumu) ama ısıyı mekanizma gibi
  okutuyor; diski yavaşlatan kuvvet sürtünme.
- Düzeltme: "Pad friction slows the disc, and the car's motion energy ends up as heat." — önce neden (sürtünme
  kuvveti), sonra enerjinin nereye gittiği. Açıklama aynı sırayla güncellendi.
- Kural → QA: Mekanizma cümlesinde önce kuvveti/nedeni, sonra enerji dönüşümünü söyle; yan ürünü amaç gibi yazma.

### 2026-12-14 · GÜRÜLTÜ
- "A" (Clear Mechanics, fren) — anlamsız.
- "Don't loose your job that pays 2x the avg salary for 24 years ... ok bet" (Wealth, mortgage-biweekly) — alaycı
  görüş, hata yok. Sinyal: wealth örneklerinde tutar seçerken izleyicinin gerçekliğine yakın, kaynaklı değerler kullan
  (ör. medyan değerler) ve "örnek" olduğunu belirt.

processed: yt:UgwU0I3Wa5vOP-nJZnJ4AaABAg, yt:UgzwFxp-apmzMIpYGh94AaABAg, yt:UgxEB0bqMFwzDTgX6Zd4AaABAg

### D9 · EKSİK (kapsam) — "ABS'yi unuttun"
- Yorum (Clear Mechanics, explainer-brake-pedal-hydraulics): "Btw u forgot ABS but I guess this is as simple as u can get"
- Değerlendirme: Haklı ama sahne bilerek basitleştirilmişti; eksik olan, neyin gösterilmediğinin ekranda söylenmemesiydi
  (HUD yalnızca "BOOSTER NOT SHOWN" diyordu).
- Düzeltme: HUD alt başlığı "BOOSTER & ABS NOT SHOWN"; açıklamaya ABS'nin basıncı saniyede birçok kez bırakıp
  yeniden uyguladığı cümlesi eklendi. Konu, sıradaki explainer bölümü olarak üretildi (`explainer-abs-brakes`).
- Kural → QA: Basitleştirilmiş mekanizmada izleyicinin bildiği büyük alt sistem (ABS, servo, şanzıman…) gösterilmiyorsa
  HUD/altyazı "X NOT SHOWN" der.

processed: yt:UgxGrVuVGBJ70av6G8B4AaABAg

### 2026-12-17 · GÜRÜLTÜ
- "Training birds for suicide missions" (Clear Mechanics, explainer-bird-hits-jet-engine) — şaka, içerik eleştirisi yok.

processed: yt:UgwlKoKFjQAGZ9l0nOJ4AaABAg

### 2026-12-20 · GÜRÜLTÜ
- "I can take on my pickle" (Bio Mechanics, bio-cant-tickle-yourself) — şaka/kelime oyunu, içerik eleştirisi yok.

processed: yt:UgyuuE-rNcdWdXJ59tt4AaABAg

### 2026-12-24 · GÖRÜŞ (çerçeve) — "Kimse zam ile primi karıştırmaz"
- Yorum (Wealth Mechanics, wealth-raise-vs-bonus): "I've never heard anyone compare a bonus to a raise or even confused the two."
- Değerlendirme: Matematik doğru; ama hook ("look similar") izleyicinin yaşamadığı bir karışıklık varsayıyordu → saman adam çerçevesi.
- Düzeltme: Hook gerçek bir karar sorusuna çevrildi: "Your boss offers a raise or a one-time bonus. Which pays you more?"
- Kural → QA: Wealth karşılaştırmalarında hook, izleyicinin gerçekten karşılaştığı bir seçimi sorar; "insanlar X'i Y sanıyor"
  gibi kanıtsız bir yanılgı varsayımıyla açılmaz.

processed: yt:UgwGLy5HD3gXvVJR1A14AaABAg

### 2026-12-25 · EKSİK (süre ayrımı) — "Benimki dakikalar/saniyeler içinde geçiyor?"
- Yorum (Bio Mechanics, bio-eyelid-twitch): "Mine fades in minutes/seconds?"
- Değerlendirme: Haklı. "Fades in days–weeks" yalnızca ara ara tekrarlayan dönemin süresiydi; tek bir seğirme saniyeler–dakikalar
  sürer. İki farklı süre tek cümlede birleşince izleyicinin kendi deneyimiyle çelişti.
- Düzeltme: 'fades' satırı "Each twitch lasts seconds to minutes. The on-and-off spells usually stop within days or weeks.";
  ekranda iki ayrı etiket; açıklama da aynı ayrımı yapıyor.
- Kural → QA: Bio'da bir belirtinin süresini verirken tek ataktaki süre ile tekrarlayan dönemin süresini ayrı söyle.

processed: yt:UgyUFbxem7MWSP0H3nV4AaABAg

### 2026-12-25 · GÜRÜLTÜ
- "When I do that I see Minecraft and I can some times scroll on YouTube shorts" (Bio Mechanics, bio-rub-eyes-stars) — şaka,
  içerik eleştirisi yok.

processed: yt:UgxMpg4dXO0LXmHI2cl4AaABAg

---

## 2027-01-02 — Gelen kutusu turu

### D10 · HATA (yön) — "Sol/sağ" deniyor ama kartlar altlı üstlü
- Yorum (Kinetic Lab, maze-race-seed108): "How you saying on the left or right if ones ontop the other"
- Kaynak: `src/catalog.ts` (`maze-race-seed108` anlatımı) + `niches/maze-race/scene.html` (A* üstte `H*0.135`, BFS altta `H*0.525`).
- Düzeltme: Anlatım "On the bottom, Breadth-First Search ... On the top, the A-star heuristic algorithm ..." olarak güncellendi.
- Kural → QA: Dikey 9:16 yerleşimde sesli yön tarifleri ("top/bottom" vs "left/right") gerçek kadrajla birebir örtüşmeli.

### D11 · EKSİK (birim belirsizliği) — "600" aylık mı toplam mı belirsiz kaldı
- Yorum (Wealth Mechanics, wealth-lease-vs-buy): "well buying it for less then two months lease cost would be the best way. stupid AI page blocked."
- Kaynak: `niches/expansion/wealth-lease-vs-buy.html` (`hook` satırı: "Lease for 400 a month, or buy for about 600.").
- Düzeltme: "or buy for about 600 a month" olarak birim tekrarlandı.
- Kural → QA: İki tutar karşılaştırılırken her iki sayıda da birim ("a month" / "a year") açıkça söylenir; ilk sayıdaki birim ikincide düşürülmez.

### 2027-01-02 · GÜRÜLTÜ (genel soru)
- "Does it work with our current theory of gravity?" (Kinetic Lab, gravity-orbit-seed106) — Genel soru (Newtonian 3-body modeli); hata değil.

processed: yt:Ugw7jWzei0a0Cpq0Qgt4AaABAg, yt:Ugxf1UqbiIT5mXj0Oj94AaABAg, yt:Ugy-54AFyFz63rqYW2J4AaABAg
