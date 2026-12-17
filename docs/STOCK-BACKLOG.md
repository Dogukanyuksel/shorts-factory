# "What Happens If…" 3D Short Konu Havuzu

Kurallar `docs/STOCK-PRODUCTION.md` dosyasında:
- Her çalışmada kanal başına ilk `- [ ]` maddeyi al.
- Aldığın maddeyi aynı commit'te `- [x] … → <job-id>` olarak işaretle.
- Sayılar sahnede yeniden hesaplanır ve kaynak HTML yorumuna yazılır.

## Wealth Mechanics (wealth)
- [x] Investing at 25 vs 35 — the cost of waiting 10 years. $300/mo at assumed 7% to age 65; compute both. → wealth-invest-25-vs-35
- [x] Lose 50%, then gain 50% — you're still down 25% (volatility drag); $10,000 → $5,000 → $7,500. → wealth-lose-50-gain-50
- [x] Skipping the 401(k) match — free money left behind. Assume 50% match on 6% of a $60K salary = $1,800/yr; 30 yrs at 7%. → (zaten yayınlanmış konu, dup)
- [x] Rule of 72 — at 8% money doubles about every 9 years; at 3% inflation prices double about every 24 years. → (zaten yayınlanmış konu, dup)
- [x] A $400 payday loan — a $15 per $100 two-week fee ≈ 391% APR (CFPB example); show rollovers. → `wealth-payday-loan-400`
- [x] A 72-month vs 48-month car loan — $30,000 at 8%: monthly payment and total interest for both. → `wealth-car-loan-72-vs-48`
- [x] Mortgage biweekly payments — 13 payments a year on $300K, 30 yrs, 6.5%: years and interest saved. → `wealth-mortgage-biweekly`
- [x] A $10,000 bonus spent vs invested at 25 — value at 65 at an assumed 7%. → `wealth-bonus-spent-vs-invested`
- [x] A 0.5% savings account vs 4.5% high-yield — $200/mo for 10 years (rates assumed, not guaranteed). → dup (`wealth-savings-rate-gap` zaten katalogda)
- [x] Inflation at 3% for 25 years — what $100 buys at the end. → dup (`wealth-100-after-20-yrs-inflation` ile neredeyse aynı)
- [x] Why prices rise (viewer request) — inflation = rising average prices (BLS CPI); demand outpacing supply, rising costs, expectations; the Fed targets ~2%. Neutral, sourced, no political claims. → `wealth-why-prices-rise`
- [x] $15/mo subscription canceled and invested for 40 years at an assumed 7%. → dup (`wealth-8-subscriptions-10-years`)
- [ ] A new $40K car vs a 3-year-old one — depreciation roughly 20% in year 1 (estimate; label it). → ertelendi (kaynaklı amortisman rakamı gerekli)
- [x] 15-year vs 30-year mortgage on $300K (rates assumed, e.g. 5.75% vs 6.5%): monthly payment and total interest for both. → `wealth-15-vs-30-mortgage`
- [x] A $1M jackpot: lump sum vs 30 yearly payments — present value at an assumed discount rate (label assumptions; before taxes). → wealth-jackpot-lump-vs-yearly
- [x] $30K student loan at 6.5% over 10 years vs paying $100 extra a month: years and interest saved. → wealth-student-loan-extra-100
- [x] 5% vs 20% down on a $350K home — loan size, monthly payment and PMI (PMI ~0.5–1%/yr is an estimate; label it). → wealth-5-vs-20-down
- [x] "0% for 12 months" deferred-interest promo — miss the payoff by $1 and back interest hits the whole balance (CFPB explainer). → wealth-deferred-interest-promo
- [ ] Packing lunch saves $10 a workday — 250 days a year invested for 20 years at an assumed 7%.
- [ ] Waiting one year to start investing $500/month — 30 vs 29 years at an assumed 7%: the cost of one year.
- [ ] A $35 overdraft fee on a $5 coffee — the equivalent APR if repaid in 3 days (CFPB: typical fee ~$35).
- [ ] $100 extra a month on a $250K, 6.5%, 30-year mortgage — years and interest saved.
- [ ] A 2% raise during 4% inflation — your real pay after 5 years (purchasing power math).

## Bio Mechanics (bio)
- [x] Cracking your knuckles — gas bubbles in synovial fluid pop; no proven arthritis link (Unger's 60-year self-test). → bio-cracking-knuckles
- [x] Holding in a sneeze — pressure spike; rare injuries (2018 BMJ case: throat rupture). Advise against holding it in. → bio-holding-in-sneeze
- [x] Brain freeze — cold palate causes rapid blood-vessel dilation and referred pain (sphenopalatine ganglioneuralgia). → `bio-brain-freeze`
- [x] Standing up too fast — blood pools in the legs, blood pressure dips, baroreceptors fire, and the heart speeds up. → `bio-standing-up-too-fast`
- [x] Your foot "falls asleep" — nerve compression gives pins and needles (paresthesia) when blood flow returns. → `bio-foot-falls-asleep`
- [x] Hiccups — the diaphragm spasms and the glottis snaps shut, making the "hic". → `bio-hiccups`
- [x] Why paper cuts hurt so much — dense nociceptors in the fingertips; a shallow cut stays open. → `bio-paper-cut`
- [x] Eating a ghost pepper — capsaicin triggers TRPV1 heat receptors; there's no real burn. → `bio-ghost-pepper`
- [x] Donating blood — about 1 pint (~470 mL); plasma is replaced in about 24 h, red cells in about 4–6 weeks (Red Cross). → bio-blood-donation-refill
- [x] A bee sting — the venom sac keeps pumping, so scrape the stinger out. Allergy warning: anaphylaxis means call emergency services. → bio-bee-sting (Lancet 1996: hız yöntemden önemli; "scrape" tavsiyesi verilmedi)
- [x] A sunburn — UVB damages skin-cell DNA; damaged cells self-destruct (apoptosis), causing peeling. → bio-sunburn
- [x] Ears popping on a plane — the Eustachian tube equalizes pressure; swallowing or yawning helps. → bio-ears-pop-plane
- [ ] Space without a suit — about 15 s of useful consciousness; you don't explode (NASA).
- [ ] Goosebumps — tiny arrector pili muscles pull each hair upright (cold or strong emotion).
- [ ] Ears ringing after a loud concert — stressed hair cells in the cochlea; repeated loud exposure can cause lasting hearing loss (NIDCD).
- [ ] Why your recorded voice sounds strange — you normally hear yourself partly through bone conduction.
- [ ] Hitting your "funny bone" — it's the ulnar nerve, lying close to the skin at the elbow.
- [ ] Cutting an onion — it releases syn-propanethial-S-oxide, which irritates the eyes and triggers tears.
- [ ] Sore muscles 1–2 days after a workout — delayed-onset muscle soreness usually peaks around 24–72 h.
- [ ] Wrinkly fingers in the bath — it's nerve-controlled (blood vessels narrow), not just skin soaking up water.
- [ ] A sneeze when you step into bright sunlight — the photic sneeze reflex (affects a sizable minority; label the estimate).
- [ ] Stomach growling — muscle waves push gas and fluid along the gut (it happens when full, too).
- [ ] Why you yawn — leading hypothesis: brain cooling (label it as a hypothesis).

## Kinetic Lab (physics)
- [x] A tunnel through the Earth — drop in and reach the other side in about 42 minutes (gravity train, uniform-density model). → `gravity-tunnel-earth-seed314`
- [x] A 60 mph crash = falling about 12 stories (v²/2g ≈ 36.7 m). → `crash-equals-fall-seed315`
- [x] Doubling your speed quadruples braking distance (kinetic energy ∝ v²). → `braking-distance-squared-seed316`
- [x] Domino chain where each is 1.5× bigger — the 29th is as tall as the Empire State Building (Whitehead 1983). → dup (`domino-chain-seed110`)
- [x] Swinging a bucket of water in a vertical loop — it doesn't spill when the top speed is ≥ √(g·r). → `bucket-loop-water-seed317`
- [x] Jumping on the Moon — 1/6 gravity, so a 0.5 m jump becomes about 3 m. → moon-jump-height-seed318
- [x] A heavy vs a light pendulum — same period; only length matters (T = 2π√(L/g)). → pendulum-mass-period-seed319
- [x] An ice skater pulls in her arms — conservation of angular momentum makes her spin faster. → skater-spin-arms-seed320
- [x] Newton's cradle — why exactly one ball flies out (momentum + energy conservation). → newtons-cradle-one-ball-seed321
- [ ] Skydiver terminal velocity — about 120 mph belly-down, about 200 mph head-down.
- [ ] A wine glass vs its resonant frequency — amplitude builds until the glass shatters.
- [ ] A ball thrown up in a moving train — it lands back in your hand (same horizontal speed; no air).
- [ ] Spinning a coin vs a ring down a ramp — the solid disc wins (rolling: I = ½mr² vs mr²).
- [ ] A satellite at 400 km is still in ~90% of surface gravity — it's falling sideways fast enough to miss (ISS ~7.7 km/s).
- [ ] Why a ladder slips — friction at the floor vs the angle (static friction limit).
- [ ] Doubling a spring's stretch doubles its force, but stores 4× the energy (½kx²).
- [ ] A bowling ball and a beach ball dropped from 50 m — air drag makes the difference (label drag model).
- [ ] Seesaw balance — a 20 kg child 2 m out balances a 40 kg adult 1 m out (torque = F·d).
- [ ] Why a car crumple zone helps — same momentum change over 10× the time = 1/10 the force.
- [ ] Throwing a ball at 45° goes farthest — but only without air (range ∝ sin 2θ).
- [ ] Boat in a pool: drop the anchor overboard and the water level falls (Archimedes).

## Clear Mechanics (explainer)
- [x] A car airbag deploys — the crash sensor fires a gas generator and the bag fills in about 30 ms. → dup (`explainer-airbag` zaten katalogda)
- [x] Pressing the brake pedal — Pascal's principle; hydraulic force multiplication at the calipers. → `explainer-brake-pedal-hydraulics`
- [x] Lightning hits a plane — current flows over the conductive skin and exits; the cabin is shielded. → `explainer-lightning-hits-plane`
- [x] A tire blows out at 70 mph — the car pulls toward the blown side; ease off, don't slam the brakes. → `explainer-tire-blowout-70mph`
- [x] How a microwave heats food — a 2.45 GHz field flips water molecules back and forth. → dup (`explainer-microwave-oven`)
- [x] How a submarine dives — ballast tanks flood and the boat goes from positive to negative buoyancy. → dup (`explainer-submarine`)
- [x] A bird hits a jet engine — fan blades are certified with bird-ingestion tests. → `explainer-bird-hits-jet-engine`
- [x] ABS braking — the valves pulse the brakes up to about 15 times a second, so you keep steering. → explainer-abs-brakes (izleyici isteği D9; sayı kaynaksız olduğu için "many times a second")
- [x] How a turbocharger works — exhaust spins a turbine that drives the intake compressor. → explainer-turbocharger
- [x] Turning a key in a pin-tumbler lock — the pins align at the shear line. → dup (`explainer-pin-tumbler-lock`)
- [x] A plane's vacuum toilet — a pressure difference pulls waste to the tank. → dup (`explainer-airplane-vacuum-toilet`)
- [x] How escalator steps flatten — two wheel tracks per step. → explainer-escalator-steps
- [x] How a refrigerator moves heat — refrigerant evaporates inside (absorbs heat) and condenses outside (releases it). → explainer-refrigerator-heat
- [ ] How a catalytic converter cleans exhaust — platinum-group metals turn CO, unburned fuel and NOx into CO2, water and N2.
- [ ] How a zipper locks — the slider's Y-channel wedges the teeth into each other.
- [ ] How a hard drive reads data — the head flies a few nanometers above a platter spinning ~5,400–7,200 rpm.
- [ ] What happens when a timing belt snaps — in an "interference" engine the open valves can hit the pistons.
- [ ] How a smoke alarm senses smoke — photoelectric: smoke scatters a light beam onto a sensor.
- [ ] How a toilet flush works — a siphon in the bowl's trapway pulls the water out.
- [ ] How a bike derailleur shifts — a cable pulls a spring-loaded cage sideways onto the next sprocket.
- [ ] How a dishwasher's spray arm spins — the water jets push it around (reaction force), no motor on the arm.
- [ ] How electric power steering helps you turn — a torque sensor reads your effort and a motor adds force.
