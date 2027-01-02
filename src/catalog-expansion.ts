export type ExpansionChannelId = "wealth" | "bio";

export interface ExpansionJob {
  id: string;
  channel: ExpansionChannelId;
  episode: string;
  title: string;
  description: string;
  tags: string[];
  categoryId: string;
}

export const EXPANSION_CHANNEL_META: Record<
  ExpansionChannelId,
  { brandName: string; guardNeedle: string; ytHandle: string; igHandle: string; playlistTitle: string; accentHex: string }
> = {
  wealth: {
    brandName: "Wealth Mechanics",
    guardNeedle: "wealth mechanics",
    ytHandle: "@wealthmechanicsshorts",
    igHandle: "wealthmechanics.hq",
    playlistTitle: "Compound Math & Money Visualized | Wealth Mechanics",
    accentHex: "#10b981",
  },
  bio: {
    brandName: "Bio Mechanics",
    guardNeedle: "bio mechanics",
    ytHandle: "@biomechanicshq",
    igHandle: "biomechanics.hq",
    playlistTitle: "Inside The Human Body | Bio Mechanics",
    accentHex: "#fb7185",
  },
};

export const EXPANSION_JOBS: ExpansionJob[] = [
  // ── WEALTH MECHANICS ($12–$22 RPM) ──
  // Curiosity-first episodes (question hook → open loop → reveals → payoff) publish before the older queue.
  // Breakout #1 (2027-01-02) — YPP yüksek tutunma vitrin Short'u (kuyruğun en başında).
  {
    id: "wealth-minimum-payment-trap",
    channel: "wealth",
    episode: "wealth-minimum-payment-trap",
    title: "The $5,000 Credit Card Trap: 9 Years of Debt",
    description:
      "Example credit card math: a $5,000 balance at 24% APR charges $100 in interest in month one alone. Pay a fixed $115 minimum each month, and only $15 touches the principal at the start — stretching payoff to about 8.6 years (103 months) and roughly $11,829 paid in total ($6,829 in interest!). Double the payment to $230/month, and the same debt disappears in 2.4 years (29 months) with ~$1,613 in interest — saving over $5,200. Example numbers only; no card or issuer implied.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #creditcard #debt #personalfinance",
    tags: ["credit card minimum payment trap", "24 percent apr math", "how to pay off credit card fast", "personal finance math", "shorts"],
    categoryId: "27",
  },
  // Stok (2027-01-02, tur 2) — tampon 6+ stok takviyesi (kuyruğun başında).
  {
    id: "wealth-annual-fee-card",
    channel: "wealth",
    episode: "wealth-annual-fee-card",
    title: "How a $95 Rewards Card Leaves You -$5 Net",
    description:
      "Example credit card math: spending $500 a month ($6,000 a year) at 1.5% cash back earns $90 over the year. Subtract a $95 annual fee and you finish at −$5 net. At 1.5%, the break-even spend just to cover a $95 fee is $6,333 a year (~$528 a month) — before even beating a $0-fee card. Always check your own annual spend against the fee and perk values. Example numbers only; no card or issuer implied.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #creditcard #personalfinance #math",
    tags: ["annual fee credit card math", "is a 95 dollar card worth it", "cash back break even", "personal finance math", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-takeout-vs-cooking",
    channel: "wealth",
    episode: "wealth-takeout-vs-cooking",
    title: "$15 Lunch vs $4 Cooking: The $2,860 Gap",
    description:
      "Example food math over 52 weeks (5 meals a week = 260 meals a year). At $15 a meal, takeout totals $3,900 a year. Cooking at $4 a meal totals $1,040 a year. That $11 difference per meal adds up to $2,860 a year — before counting delivery fees or tips, which widen the gap further. Even cutting takeout in half saves over $1,400 a year in this example. Actual grocery and restaurant prices vary.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #budgeting #personalfinance #math",
    tags: ["takeout vs cooking cost", "lunch budget math", "save money cooking", "personal finance math", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-repair-or-replace",
    channel: "wealth",
    episode: "wealth-repair-or-replace",
    title: "$300 Repair vs $800 New: The 50% Rule",
    description:
      "Example appliance decision: a $300 repair quote on a machine that costs $800 to replace. That repair is 37.5% of the replacement price. A common consumer rule of thumb (Consumer Reports / appliance guides): if the repair is under 50% of a new unit's price and the machine is less than halfway through its typical lifespan, repairing often wins. If $300 buys 4 more years ($75/yr), it beats $800 over 10 years ($80/yr). Example numbers only; reliability and energy efficiency also matter.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #appliances #personalfinance #math",
    tags: ["repair or replace appliance", "50 percent repair rule", "appliance repair math", "personal finance math", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-private-vs-tradein",
    channel: "wealth",
    episode: "wealth-private-vs-tradein",
    title: "Trading In Your Car Quietly Costs $1,730",
    description:
      "Example numbers for the same used car: a dealer trade-in offer of $9,500 versus a private sale at $12,000 — a $2,500 gross gap. Subtract an example $200 for detailing and listings ($11,800 net). In many US states, trading in also lowers sales tax on your next car (for example, 6% on $9,500 = $570 tax credit, bringing the trade-in value to $10,070). Private sale still comes out ahead by ~$1,730 in this example, though it takes extra time and buyer meetings. State tax rules and car values vary.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #carsale #personalfinance #math",
    tags: ["trade in vs private sale", "selling a car math", "car trade in tax credit", "personal finance math", "shorts"],
    categoryId: "27",
  },
  // Stok (2027-01-02) — acil stok takviyesi (kuyruğun başında).
  {
    id: "wealth-late-fee-trap",
    channel: "wealth",
    episode: "wealth-late-fee-trap",
    title: "Miss a $25 Bill by 1 Day → 120% Penalty",
    description:
      "Example numbers: miss a $25 credit card minimum payment by one day, and a $30 late fee lands on top. That fee is 120% of the payment you missed — turning $25 into $55 overnight. Miss it three times in a year and you burn $90 in fees alone, before interest. Typical US credit card late fees average around $30–$32 (CFPB), though exact fees vary by card and issuer. Setting autopay for at least the minimum payment can prevent accidental late fees. Example only; no card or issuer implied.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #creditcard #personalfinance #math",
    tags: ["credit card late fee", "minimum payment math", "late fee trap", "personal finance math", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-old-vs-new-fridge",
    channel: "wealth",
    episode: "wealth-old-vs-new-fridge",
    title: "Your Old Garage Fridge Quietly Burns $1,500",
    description:
      "Example electricity math at an assumed 15¢ per kWh (near the US residential average, EIA). An older fridge using about 1,000 kWh a year costs roughly $150 a year in power — $1,500 over 10 years. A modern efficient model at about 400 kWh a year costs roughly $60 a year — $600 over 10 years (US DOE / ENERGY STAR typical ranges). That is a $900 gap in electricity alone over a decade, before counting the purchase price of a new unit. Actual usage and rates vary.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #electricity #personalfinance #math",
    tags: ["old fridge electricity cost", "garage fridge power bill", "energy star savings", "personal finance math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-25, tur 3) — kuyruğun başında.
  {
    id: "wealth-lease-vs-buy",
    channel: "wealth",
    episode: "wealth-lease-vs-buy",
    title: "Lease or Buy a Car? The 10-Year Total",
    description:
      "Example numbers for the same $30,000 car. Leasing at $400 a month, one lease after another, costs $48,000 over ten years, with no car at the end. Buying with a 7% loan over five years is about $594 a month, or $35,642. Add an assumed $1,000 a year for repairs in years six to ten and the total is $40,642, and you still own a ten-year-old car. Leasing is cheaper at first; in this example the totals cross just after year eight. No down payment in either case. Insurance, taxes, mileage fees, routine maintenance and resale value aren't counted, and real prices vary. Leasing does get you a newer car every few years. No brand, lender or product implied.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #carlease #personalfinance #math",
    tags: ["lease vs buy car", "is leasing a car worth it", "car loan math", "personal finance math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-25, tur 2) — kuyruğun başında.
  {
    id: "wealth-tv-warranty",
    channel: "wealth",
    episode: "wealth-tv-warranty",
    title: "Is a $200 Warranty on a $600 TV Worth It?",
    description:
      "Example prices: 100 shoppers each buy a $600 TV and a $200 multi-year warranty, so together they pay $20,000 for coverage. A 2013 Consumer Reports analysis put flat-screen TV failures at about 3% in the first four years (older data; rates vary by brand). Replacing three TVs costs $1,800. For the warranty to break even, $200 ÷ $600 = about 1 in 3 sets would have to fail, assuming a full replacement each time. The maker's own first-year cover isn't counted. A warranty can still help if one failure would wreck your budget. No brand, store or product implied.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #warranty #personalfinance #math",
    tags: ["is an extended warranty worth it", "tv warranty math", "break even explained", "personal finance math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-25, tur 1) — kuyruğun başında.
  {
    id: "wealth-savings-rate",
    channel: "wealth",
    episode: "wealth-savings-rate",
    title: "$10,000 at 0.01% vs 4%: What Five Years Pays",
    description:
      "Example rates: the same $10,000 left alone at 0.01% APY or at 4% APY. After one year, that's about $1 of interest vs about $400. Keep those rates for five years, with no deposits or withdrawals, and it's about $5 vs about $2,167, because the interest itself starts earning interest. Real rates vary by account and change over time, so check what yours pays. Taxes and fees not counted. No bank, account or product implied.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #savings #compoundinterest #personalfinance",
    tags: ["savings account interest rate", "apy explained", "compound interest example", "personal finance math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-24, tur 3) — kuyruğun başında.
  {
    id: "wealth-led-vs-old-bulb",
    channel: "wealth",
    episode: "wealth-led-vs-old-bulb",
    title: "Old Bulb vs LED: What a Year of Light Costs",
    description:
      "Example numbers: an old 60 W incandescent bulb vs a 9 W LED with about the same light. Three hours a day is about 1,095 hours a year, so they use about 65.7 kWh vs 9.9 kWh. At an example 15 cents per kWh, that's about $9.86 vs $1.48 a year for one bulb. Across 20 bulbs at home, the gap is about $168 a year. Energy cost only: bulb prices and lifespans are not counted, and electricity rates vary. No brand or product implied.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #electricity #personalfinance #math",
    tags: ["led vs incandescent cost", "light bulb electricity cost", "how much does a light bulb cost to run", "personal finance math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-24, tur 2) — kuyruğun başında.
  {
    id: "wealth-real-hourly-wage",
    channel: "wealth",
    episode: "wealth-real-hourly-wage",
    title: "What You Really Earn Per Hour",
    description:
      "Example numbers: a job paying $20 an hour for 8 paid hours is $160 a day. Add a 30-minute commute each way, and that's 9 hours of your day: $160 ÷ 9 ≈ $17.78 an hour. Spend an example $10 a day on gas or fares, and it drops to about $16.67 an hour. Pre-tax; other work costs not counted. Example numbers only; no employer implied.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #salary #personalfinance #math",
    tags: ["real hourly wage", "commute cost math", "true hourly pay", "personal finance math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-24, tur 1) — kuyruğun başında.
  {
    id: "wealth-bulk-waste",
    channel: "wealth",
    episode: "wealth-bulk-waste",
    title: "Is the Big Pack Really Cheaper?",
    description:
      "Example prices: a $9 small pack, or a $20 big pack that lasts three times longer. Use it all and the big pack costs $6.67 per small pack's worth, cheaper than $9. But if half of it spoils, you only use 1.5 packs' worth, so you're paying $13.33 for the same amount. To break even you need to use about 74% of the big pack. Example prices only; no store, brand or product implied.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #shopping #personalfinance #math",
    tags: ["is buying in bulk worth it", "bulk buying math", "food waste cost", "personal finance math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-23, tur 4) — kuyruğun başında.
  {
    id: "wealth-points-value",
    channel: "wealth",
    episode: "wealth-points-value",
    title: "Same 60,000 Points: $600 or $420",
    description:
      "Rewards points don't have one fixed value; it depends on how you redeem them. Example: 60,000 points at 1 cent each is $600, but the same points at 0.7 cents each is $420, a $180 gap. To compare options, divide the dollar value by the points you spend. Example values only; redemption rates vary by program and option; no card, program or product implied or recommended.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #creditcards #personalfinance #math",
    tags: ["credit card points value", "how much are points worth", "cents per point", "personal finance math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-23, tur 3) — kuyruğun başında.
  {
    id: "wealth-raise-vs-bonus",
    channel: "wealth",
    episode: "wealth-raise-vs-bonus",
    title: "A 5% Raise vs a $2,000 Bonus Over 3 Years",
    description:
      "Example numbers: on a $50,000 salary, a 5% raise is $2,500 more a year. A $2,000 bonus is paid just once. Because the raise stays in your pay, it comes again next year and the year after: over three years that's $7,500 versus $2,000. Future percentage raises would also build on the higher pay. Pre-tax amounts; taxes, job changes and future raises are not counted. Example numbers only; no employer implied.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #salary #personalfinance #math",
    tags: ["raise vs bonus", "salary raise math", "is a raise better than a bonus", "personal finance math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-23, tur 2) — kuyruğun başında.
  {
    id: "wealth-cost-per-wear",
    channel: "wealth",
    episode: "wealth-cost-per-wear",
    title: "A $40 Coat vs a $120 Coat: Cost per Wear",
    description:
      "Example numbers with assumed wear counts: a $40 coat that lasts about 30 wears costs about $1.33 every time you put it on. A $120 coat that lasts about 150 wears costs $0.80 a wear. For the same 150 wears, you'd buy five of the cheaper coats: $200 versus $120. It only works out if you'd really wear it that much; cleaning and repairs are not counted. Example numbers only; no brand or product implied.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #shopping #personalfinance #math",
    tags: ["cost per wear", "cheap vs quality clothes", "shopping math", "personal finance math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-23, tur 1) — kuyruğun başında.
  {
    id: "wealth-round-up",
    channel: "wealth",
    episode: "wealth-round-up",
    title: "How Much Rounding Up Purchases Saves a Year",
    description:
      "Example numbers: round-up savings rounds each card purchase up to the next dollar and moves the change to savings. A $4.35 coffee becomes $5.00, and $0.65 goes to savings. Assume about two purchases a day with an average round-up of $0.50: that's about $1 a day, or roughly $365 a year. Interest is not counted. Watch for monthly fees: a $3/month fee is $36 a year, about 10% of that. Example numbers only; no bank, app or product implied.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #saving #personalfinance #math",
    tags: ["round up savings", "spare change savings", "saving money math", "personal finance math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-22, tur 5) — kuyruğun başında.
  {
    id: "wealth-atm-fees",
    channel: "wealth",
    episode: "wealth-atm-fees",
    title: "What Out-of-Network ATM Fees Cost a Year",
    description:
      "Example numbers: one out-of-network ATM withdrawal costs $4.50 in total fees (your bank's fee plus the ATM owner's fee; US surveys put the typical total around $4–5). On a $40 withdrawal, that's 11.25%. Do it twice a week and that's 104 withdrawals a year: 104 × $4.50 = $468 in fees. Using your own bank's ATMs or getting cash back at checkout can avoid most of it. Example numbers only; no bank or ATM network implied.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #banking #personalfinance #math",
    tags: ["atm fees", "out of network atm fee", "bank fees math", "personal finance math", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-phone-upgrade",
    channel: "wealth",
    episode: "wealth-phone-upgrade",
    title: "Upgrading Your Phone Every 2 Years vs 4",
    description:
      "Example numbers with assumed resale values: a $1,000 phone sold after 2 years for about $400 costs $600 per cycle, about $300 a year. Keep it 4 years and sell it for about $150, and it costs $850 per cycle, about $213 a year. Over 8 years, that's 4 phones for $2,400 versus 2 phones for $1,700: $700 less. Battery replacement, repairs, trade-in deals and financing are not counted, and real resale values vary. No brand or product implied.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #phone #personalfinance #math",
    tags: ["how often to upgrade phone", "phone upgrade cost", "resale value math", "personal finance math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-22, tur 4) — kuyruğun başında.
  {
    id: "wealth-free-shipping",
    channel: "wealth",
    episode: "wealth-free-shipping",
    title: "Is Free Shipping Costing You More?",
    description:
      "Example numbers: your cart is $35 and shipping costs $6. Free shipping starts at $50, so you add a $15 item to qualify. Now you pay $50 instead of $41: $9 more out of pocket to avoid a $6 fee. It only works out if that extra item is something you'd buy soon anyway; then you really do save the $6. Otherwise, paying the shipping or waiting and bundling orders costs less. Example numbers only; no store or product implied.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #shopping #personalfinance #math",
    tags: ["is free shipping worth it", "free shipping threshold", "shopping math", "personal finance math", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-monthly-premium",
    channel: "wealth",
    episode: "wealth-monthly-premium",
    title: "Paying Insurance Monthly vs Once a Year",
    description:
      "Example policy: $1,200 if you pay once a year, or $108 a month. Twelve monthly payments add up to $1,296, which is $96 (8%) more for spreading the cost out. If you treat the monthly plan as borrowing the $1,200 and paying it back in 12 payments at the start of each month, the extra cost works out to about 17% APR. Some insurers charge little or nothing extra for monthly payments, so compare the two prices on your own policy. Example numbers only; no insurer or product implied.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #insurance #personalfinance #math",
    tags: ["pay insurance monthly or yearly", "insurance premium math", "installment fee", "personal finance math", "shorts"],
    categoryId: "27",
  },
  // Breakout #1 (2027-01-02) — YPP yüksek tutunma vitrin Short'u (kuyruğun en başında).
  {
    id: "bio-dive-reflex",
    channel: "bio",
    episode: "bio-dive-reflex",
    title: "Cold Water on Your Face Slows Your Heart",
    description:
      "Splash cold water on your face and your heart rate drops within seconds. Cold receptors around your nose and eyes fire the trigeminal nerve to your brainstem, triggering the mammalian dive reflex. Your brainstem sends a rapid calming signal down the vagus nerve to slow your heart's pacemaker by roughly 10–25%, while peripheral blood vessels narrow to conserve oxygen for your brain and heart. Schematic 3D model.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #biology #divereflex #vagusnerve #science",
    tags: ["mammalian dive reflex explained", "cold water slows heart rate", "vagus nerve cold face", "human biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2027-01-02, tur 2) — tampon 6+ stok takviyesi (kuyruğun başında).
  {
    id: "bio-why-carsick",
    channel: "bio",
    episode: "bio-why-carsick",
    title: "Why Your Brain Triggers Nausea in a Car",
    description:
      "Why does looking at your phone in a moving car trigger nausea? The leading scientific explanation is sensory conflict theory (Reason & Brand, 1975). Fluid-filled canals in your inner ear feel every turn, bump, and speed change, telling your brain you are moving. Meanwhile, your eyes focus on a still screen inside the cabin and report zero motion. Those clashing signals trigger the brain's nausea center. Looking out at the horizon lets both sensors agree again. Schematic model.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #biology #motionsickness #humanbody #science",
    tags: ["why do you get carsick", "motion sickness explained", "sensory conflict theory", "human biology", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-why-you-snore",
    channel: "bio",
    episode: "bio-why-you-snore",
    title: "Inside Your Throat: What Causes Snoring",
    description:
      "Why do you only snore while asleep? When you are awake, throat muscles hold your upper airway wide open for quiet breathing. During sleep, muscles in the soft palate, uvula, and throat relax and sag inward, narrowing the passage. Air speeds up through that tighter gap and makes the relaxed soft tissues flutter and vibrate, creating the snoring sound. Loud, frequent snoring with gasping or daytime fatigue can be a sign of sleep apnea — see a doctor if that happens. Schematic airway model.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #biology #snoring #sleep #science",
    tags: ["why do people snore", "snoring airway anatomy", "soft palate vibration", "human biology", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-hypnic-jerk",
    channel: "bio",
    episode: "bio-hypnic-jerk",
    title: "Why Your Leg Suddenly Jerks as You Fall Asleep",
    description:
      "Ever feel your leg suddenly kick right as you drift off to sleep? It is called a hypnic jerk (or sleep start), and an estimated 60–70% of people experience them. The exact cause is not fully settled. One leading idea is a brief misfire between wake-promoting and sleep-promoting circuits in the brainstem as muscle tension drops, firing a quick motor pulse down the spinal cord. They are common and harmless, though fatigue, stress, and caffeine can make them more frequent. Schematic nerve model.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #biology #sleep #hypnicjerk #science",
    tags: ["why does my leg jerk before sleep", "hypnic jerk explained", "sleep start twitch", "human biology", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-mosquito-bite-itch",
    channel: "bio",
    episode: "bio-mosquito-bite-itch",
    title: "What a Mosquito Leaves Inside Your Skin",
    description:
      "It is not the needle poke that makes a mosquito bite itch. While feeding, a female mosquito injects saliva containing anticoagulants so your blood does not clot. Your immune system spots those foreign saliva proteins as intruders, and mast cells release histamine. Histamine widens nearby blood vessels — causing the red, swollen bump — and stimulates local nerve endings that send an itch signal to your brain. Scratching irritates the skin and triggers even more histamine. Schematic skin model.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #biology #mosquitobite #histamine #science",
    tags: ["why do mosquito bites itch", "histamine mosquito saliva", "immune response skin", "human biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2027-01-02) — acil stok takviyesi (kuyruğun başında).
  {
    id: "bio-unique-fingerprints",
    channel: "bio",
    episode: "bio-unique-fingerprints",
    title: "Same DNA, Different Fingerprints: How?",
    description:
      "Identical twins share 100% of their DNA, yet their fingerprints are still completely different. Between roughly weeks 10 and 17 in the womb, tiny volar pads swell on fetal fingertips. As deeper skin layers grow faster than the outer layer, the surface buckles and folds into ridges (Kücken & Newell, 2005; Glover et al., Cell, 2023). Tiny random differences in womb fluid pressure, blood flow, and pad shape steer every loop and whorl. Once formed before birth, the ridge pattern stays for life. Schematic 3D model.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #biology #fingerprints #humanbody #science",
    tags: ["why are fingerprints unique", "identical twins fingerprints", "how fingerprints form", "human biology", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-freckles-in-sun",
    channel: "bio",
    episode: "bio-freckles-in-sun",
    title: "Why Freckles Suddenly Show Up in the Sun",
    description:
      "Why do freckles appear after a sunny week? Ultraviolet (UV) sunlight hits the skin and signals pigment cells called melanocytes to make more melanin. In people with certain genetic variants (often involving the MC1R gene), melanocytes concentrate extra melanin in tiny clusters (ephelides) instead of spreading it evenly. That dark pigment absorbs UV light to help shield nearby cell DNA. When UV drops in winter, freckles fade as outer skin cells shed. See a doctor or dermatologist for any spot that changes in size, shape, or color. Schematic skin model.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #biology #freckles #skin #science",
    tags: ["why do freckles appear", "melanin sun skin", "how freckles form", "human biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-25, tur 3) — kuyruğun başında.
  {
    id: "bio-side-stitch",
    channel: "bio",
    episode: "bio-side-stitch",
    title: "That Sharp Pain When You Run: Side Stitches",
    description:
      "A side stitch is a sharp pain just under the ribs while you run. About 70% of runners report having had one in the past year (Morton & Callister, Sports Medicine, 2015). The cause isn't settled. An older idea blames a cramp in the diaphragm, the dome of muscle that pulls air in. A newer idea blames irritation of the peritoneum, the thin lining of the belly wall. A big meal or drink right before running makes one more likely. It usually fades when you slow down or stop. Chest pain is different: get medical help. Schematic; lungs and intestines not shown; bounce exaggerated.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #biology #running #humanbody #science",
    tags: ["what causes a side stitch", "side pain when running", "diaphragm", "exercise science", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-25, tur 2) — kuyruğun başında.
  {
    id: "bio-sun-sneeze",
    channel: "bio",
    episode: "bio-sun-sneeze",
    title: "Why the Sun Makes Some People Sneeze",
    description:
      "Step into bright sun and suddenly sneeze? It's called the photic sneeze reflex. Estimates vary, from about 1 in 10 to about 1 in 3 people, and there are few large studies. Light hits your eye and the optic nerve carries the signal to your brain. One leading idea is cross-talk: the strong signal stirs up the nearby trigeminal nerve, which senses your nose, so your brain reads a tickle that isn't there and fires a sneeze. The exact cause isn't settled, and it often runs in families. Nerve routes schematic, signals slowed.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #biology #sneeze #humanbody #science",
    tags: ["why does the sun make me sneeze", "photic sneeze reflex", "achoo syndrome", "human biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-25, tur 1) — kuyruğun başında.
  {
    id: "bio-pupils-dark",
    channel: "bio",
    episode: "bio-pupils-dark",
    title: "Why Your Pupils Get Bigger in the Dark",
    description:
      "Your iris, the colored part of your eye (about 12 mm across), is a ring of muscle with a hole in the middle: the pupil. In bright light, a ring-shaped muscle squeezes the pupil down to about 2 to 4 mm. In the dark, spoke-like muscles pull it open to about 4 to 8 mm. Going from 3 mm to 7 mm gives the light about 5 times more area to get in, so you can see more in dim light. Sizes vary with age. If your pupils suddenly change, or are different sizes, see a doctor. Front view simplified; the retina's slower dark adaptation not shown.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #biology #eyes #humanbody #science",
    tags: ["why do pupils dilate in the dark", "how the iris works", "pupil size explained", "human biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-24, tur 3) — kuyruğun başında.
  {
    id: "bio-dizzy-spinning",
    channel: "bio",
    episode: "bio-dizzy-spinning",
    title: "Why the Room Keeps Spinning After You Stop",
    description:
      "Each inner ear has three tiny loops filled with fluid. At the base of each loop, a gel flap sits on hair cells. When you start to spin, the fluid lags behind and bends the flap, so your brain senses the turn. Keep spinning steadily and the fluid catches up, so the feeling fades. Stop suddenly and the fluid keeps swirling, bending the flap the other way, so your brain feels a spin that isn't happening until it settles. If you often feel dizzy without spinning, or with fainting or hearing changes, see a doctor. One canal shown, enlarged; timing sped up.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #biology #innerear #humanbody #science",
    tags: ["why do you get dizzy after spinning", "inner ear balance", "semicircular canals explained", "human biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-24, tur 2) — kuyruğun başında.
  {
    id: "bio-eyelid-twitch",
    channel: "bio",
    episode: "bio-eyelid-twitch",
    title: "Why Your Eyelid Twitches on Its Own",
    description:
      "A thin ring of muscle around your eye, the orbicularis oculi, closes your lids when you blink. In a common eyelid twitch, a few of its fibers fire in tiny bursts on their own, usually in the lower lid. It's often linked to being tired, stressed or having lots of caffeine, and it's usually harmless: each twitch lasts seconds to minutes, and the on-and-off spells usually stop on their own within days or weeks. If a twitch lasts more than a few weeks, closes your eye completely, or spreads to other parts of your face, see a doctor. Simplified eye; skin and other muscles not shown; twitch exaggerated.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #biology #eyes #humanbody #science",
    tags: ["why does my eyelid twitch", "eyelid twitching explained", "eye twitch", "human biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-24, tur 1) — kuyruğun başında.
  {
    id: "bio-charley-horse",
    channel: "bio",
    episode: "bio-charley-horse",
    title: "What Happens in a Charley Horse at Night",
    description:
      "A charley horse is a sudden, involuntary cramp, most often in the calf. The nerve to the muscle starts firing on its own, again and again, so the fibers contract hard and can't let go: the muscle knots up and pulls your heel up, pointing your foot down. In bed your foot often points down anyway, which keeps the calf short; that's one leading idea for why night cramps start, but the exact cause is often unknown. Cramps usually pass within seconds to minutes, though the muscle can stay sore. If you get frequent or severe cramps, or swelling or weakness, see a doctor. Simplified lower leg; other muscles not shown.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #biology #muscles #humanbody #science",
    tags: ["charley horse explained", "why do i get leg cramps at night", "calf cramp", "human biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-23, tur 4) — kuyruğun başında.
  {
    id: "bio-heavy-legs",
    channel: "bio",
    episode: "bio-heavy-legs",
    title: "Why Your Legs Feel Heavy After Standing All Day",
    description:
      "When you stand, gravity pulls blood down into the veins of your legs. When you walk, your calf muscles squeeze those veins and push blood back up toward your heart, and one-way valves stop it from sliding back down. Stand still for hours and that pump goes quiet: blood pools in the leg veins and some fluid seeps into the surrounding tissue, so your legs feel heavy and a little puffy. If one leg becomes painful, red, warm or swollen, see a doctor. Simplified leg with one vein and four valves; arteries and lymph not shown.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #biology #circulation #humanbody #science",
    tags: ["why do my legs feel heavy after standing", "calf muscle pump", "blood pooling in legs", "human biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-23, tur 3) — kuyruğun başında.
  {
    id: "bio-sore-muscles",
    channel: "bio",
    episode: "bio-sore-muscles",
    title: "Why Your Muscles Hurt Days After a Workout",
    description:
      "Delayed-onset muscle soreness: new or harder exercise causes tiny tears in muscle fibers, especially when muscles lengthen under load, like walking downhill or lowering a weight. As your body repairs them, inflammation makes the nerves in the area more sensitive, so soreness usually starts the next day, peaks around one to three days later, then fades. It isn't caused by lactic acid, which clears within about an hour. If you have severe pain, major swelling or dark urine after exercise, see a doctor. Simplified muscle model; tears and repair shown schematically.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #biology #muscles #fitness #science",
    tags: ["why are my muscles sore days later", "doms explained", "muscle soreness after workout", "human biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-23, tur 2) — kuyruğun başında.
  {
    id: "bio-bruise-colors",
    channel: "bio",
    episode: "bio-bruise-colors",
    title: "Why a Bruise Turns Purple, Green, Then Yellow",
    description:
      "A bump breaks tiny blood vessels, and blood leaks into the tissue under your skin. At first the trapped blood looks red, then blue or purple as it loses oxygen. Your body's clean-up cells break the red pigment down into biliverdin, which is green, then into bilirubin, which is yellow, before it's cleared and the bruise fades, often over about one to two weeks. Timing varies a lot with size, depth and the person. If you bruise easily for no clear reason, or a bruise doesn't fade, see a doctor. Simplified skin model, time sped up, colors schematic.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #biology #body #science #skin",
    tags: ["why do bruises change color", "bruise colors explained", "biliverdin bilirubin", "human biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-23, tur 1) — kuyruğun başında.
  {
    id: "bio-cold-hands",
    channel: "bio",
    episode: "bio-cold-hands",
    title: "Why Your Hands Get Cold Before the Rest of You",
    description:
      "When you're cold, your body's top priority is keeping your core organs warm. Nerves signal the small blood vessels in the skin of your hands and feet to narrow, so less warm blood flows out to them and less heat escapes into the air. Fingers are also thin, with lots of surface for their size, so they cool quickly. If your fingers often turn white, blue or numb in the cold, see a doctor. Simplified body model, one vessel drawn, temperature shown as color only.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #biology #body #science #cold",
    tags: ["why do my hands get cold", "cold hands explained", "blood flow in the cold", "human biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-22, tur 5) — kuyruğun başında.
  {
    id: "bio-why-shiver",
    channel: "bio",
    episode: "bio-why-shiver",
    title: "Why Your Body Shakes When You Get Cold",
    description:
      "When your core temperature starts to drop, the hypothalamus, your brain's thermostat, sends signals that make your skeletal muscles tighten and relax very fast, on their own. Those quick contractions don't move you anywhere, so their energy turns into heat; shivering can make several times more heat than your muscles make at rest. Once you warm back up, the shaking stops. If you're shivering a lot and can't warm up, or someone seems confused and very cold, see a doctor or get medical help. Simplified muscle model, twitch slowed, temperature shown qualitatively.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #biology #body #science #cold",
    tags: ["why do we shiver", "shivering explained", "body temperature", "human biology", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-nail-growth",
    channel: "bio",
    episode: "bio-nail-growth",
    title: "Why Fingernails Grow Faster Than Toenails",
    description:
      "Nails grow from a hidden root, the matrix, under the skin at the base of the nail. On average, adult fingernails grow about 3.5 mm a month and toenails about 1.6 mm a month (Yaemsiri et al., 2010), so a lost fingernail regrows in about 6 months while a big toenail can take 12 to 18 months. Commonly cited reasons: fingertips get more blood flow and more everyday use, while toes stay cooler and farther from the heart. Rates vary from person to person. If a nail changes color or shape, see a doctor. Simplified nail model, growth sped up, not to scale.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #biology #nails #body #science",
    tags: ["why do fingernails grow faster", "nail growth rate", "toenail growth", "human biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-22, tur 4) — kuyruğun başında.
  {
    id: "bio-why-blush",
    channel: "bio",
    episode: "bio-why-blush",
    title: "Why Your Face Turns Red When You're Embarrassed",
    description:
      "Blushing starts with your fight-or-flight system. When you feel embarrassed, your body releases adrenaline, and in your face that signal makes small blood vessels widen. Your cheeks have lots of these vessels close to the surface, so more blood flowing near the skin makes it look red and feel warm. As the signal settles, the vessels narrow again and the redness fades, usually within minutes. Why humans blush at all is still debated, and the exact mechanism is still studied. Simplified skin cross-section; vessels and particles illustrative; not to scale. Frequent flushing that comes with other symptoms is worth asking a doctor about.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #blushing #body #biology #science",
    tags: ["why do we blush", "blushing explained", "why your face turns red", "human biology", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-salty-thirst",
    channel: "bio",
    episode: "bio-salty-thirst",
    title: "Why Salty Food Makes You Thirsty",
    description:
      "When you eat salty food, the salt is absorbed into your blood and makes it saltier. Water then moves out of nearby cells toward the higher salt concentration (osmosis), so the cells shrink slightly. Special sensor cells in the brain, in an area called the hypothalamus, notice that shrinking. They switch on thirst and trigger a hormone (ADH) that tells your kidneys to hold on to more water. Drink water, and the balance comes back. Simplified: one sensor cell shown, particles illustrative and not real counts, brain and kidneys shown only as labels; not to scale. Extreme or constant thirst can be a reason to see a doctor.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #salt #thirst #biology #science",
    tags: ["why does salt make you thirsty", "osmosis explained", "thirst biology", "human biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-22, tur 3) — kuyruğun başında.
  {
    id: "wealth-gas-detour",
    channel: "wealth",
    episode: "wealth-gas-detour",
    title: "Is Driving Across Town for Cheaper Gas Worth It?",
    description:
      "Example numbers: you fill up 12 gallons at a station 10 cents a gallon cheaper. That saves $1.20 at the pump. But the station is 5 miles away, so the detour adds 10 miles round trip. At 25 miles per gallon that burns 0.4 gallons — at about $3.50 a gallon, roughly $1.40 of extra gas. You end up about 20 cents behind, plus around 20 minutes of driving, and wear on the car isn't even counted. The fix: compare the savings to the extra miles — cheaper gas pays when it's on your way or the gap per gallon is big. Example numbers only; your fill-up size, MPG and prices change the result.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #money #gas #personalfinance #math",
    tags: ["is cheaper gas worth the drive", "gas price math", "saving money on gas", "personal finance math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-22, tur 3) — kuyruğun başında.
  {
    id: "bio-why-yawn",
    channel: "bio",
    episode: "bio-why-yawn",
    title: "Why Do We Yawn? The Leading Idea",
    description:
      "A yawn is a long, deep inhale with a wide stretch of the jaw, followed by a shorter exhale. Why we do it is still not settled. One leading hypothesis is brain cooling: the rush of air, cooler than the body, and the jaw stretch that boosts blood flow through the head may carry a little heat away from the brain. Some studies find that how often people yawn changes with the air temperature, as this idea predicts — but other explanations exist, and the question is still being researched. Head simplified and not to scale; air and blood particles illustrative; brain temperature shown qualitatively, not measured. If you notice constant, excessive yawning that's new for you, it's worth mentioning to a doctor.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #yawn #brain #biology #science",
    tags: ["why do we yawn", "yawning brain cooling", "why are yawns contagious", "human biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-22, tur 2) — kuyruğun başında.
  {
    id: "wealth-stacked-discounts",
    channel: "wealth",
    episode: "wealth-stacked-discounts",
    title: "Why 20% Off Plus 20% Off Isn't 40% Off",
    description:
      "Example price: $100. The first 20% off takes off $20, leaving $80. The second 20% is taken from the new price, $80, so it only takes off $16, leaving $64. In total you save $36 — 36% off, not 40%. \"40% off\" would have been $60, so the stacked deal costs $4 more than it sounds. The quick way: multiply what you pay at each step — 0.8 × 0.8 = 0.64, so you pay 64% of the price. Example numbers only; no store or product implied.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #discounts #percentages #shopping #personalfinance",
    tags: ["stacked discounts", "20 percent off twice", "discount math", "percentage math shopping", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-22) — kuyruğun başında.
  {
    id: "wealth-car-upgrade-cost",
    channel: "wealth",
    episode: "wealth-car-upgrade-cost",
    title: "What a $15,000 Car Upgrade Really Costs",
    description:
      "Example numbers, both cars paid in cash: a $40,000 car vs a $25,000 car leaves a $15,000 difference. If that $15,000 were invested at an assumed 7% a year, compounded yearly, it would grow to 15,000 × 1.07¹⁰ ≈ $29,507 after 10 years — about $14,507 of growth. That is the opportunity cost of the upgrade under these assumptions. It leaves out depreciation, resale value, insurance, fuel, repairs, taxes and fees, and real returns vary and are not guaranteed. Which car is right depends on your situation; this only shows the math.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #opportunitycost #cars #compounding #personalfinance",
    tags: ["opportunity cost of a car", "cheap car vs expensive car", "compound interest example", "car buying math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-21, tur 2) — kuyruğun başında.
  {
    id: "wealth-tip-math",
    channel: "wealth",
    episode: "wealth-tip-math",
    title: "Tip Math You Can Do Without Your Phone",
    description:
      "Example bill of $60. For 10%, move the decimal one place: $60.00 becomes $6.00. Double it for 20%: $12. Add half of the 10% for 15%: $6 + $3 = $9. 25% is $15. On this bill every 5 percentage points is $3 — so if you ate out like this once a week, a 5-point difference adds up to $3 × 52 = $156 over a year. How much to tip is your choice and depends on where you are and the service; this only shows the arithmetic.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #tipping #mentalmath #budgeting #personalfinance",
    tags: ["how to calculate a tip", "tip math", "15 vs 20 percent tip", "mental math percentages", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-21) — kuyruğun başında.
  {
    id: "wealth-family-size-unit-price",
    channel: "wealth",
    episode: "wealth-family-size-unit-price",
    title: "When the Family Size Box Costs More per Ounce",
    description:
      "Example prices, not a specific store or brand: a 32 oz \"family size\" box costs $6.99, which works out to about 21.8¢ per ounce. A 16 oz box costs $3.29 — about 20.6¢ per ounce. Two small boxes give you the same 32 oz for $6.58, which is $0.41 less than the big box. Bigger packages are often cheaper per ounce, but not always — the unit price printed on many shelf tags lets you compare. Real prices, sales and package sizes vary.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #unitprice #groceries #budgeting #personalfinance",
    tags: ["unit price", "family size vs regular size", "price per ounce", "grocery budgeting math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-20, tur 3) — kuyruğun başında.
  {
    id: "wealth-credit-utilization",
    channel: "wealth",
    episode: "wealth-credit-utilization",
    title: "Same $1,000 Balance, Two Credit Limits",
    description:
      "Example numbers: you owe $1,000 on a credit card. On a $2,000 limit, that's 50% of your limit used; on a $10,000 limit, the same $1,000 is just 10%. That share — balance divided by limit — is called credit utilization, and credit scores pay attention to it. FICO publishes its category weights (myFICO): payment history about 35%, amounts owed about 30%, length of credit history 15%, new credit 10% and credit mix 10%; utilization is part of amounts owed. Other scoring models weigh things differently, and no score changes are shown here. This is not a suggestion to open new cards or change your limits.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #credit #creditscore #utilization #personalfinance",
    tags: ["credit utilization", "credit utilization ratio", "how credit scores work", "amounts owed fico", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-20, tur 2) — kuyruğun başında.
  {
    id: "wealth-gym-cost-per-visit",
    channel: "wealth",
    episode: "wealth-gym-cost-per-visit",
    title: "What a $50 Gym Membership Costs per Visit",
    description:
      "Example price, not a specific gym: a $50 monthly membership is $600 a year. Go once a month and that one workout costs the full $50. Go 4 times and each visit costs $12.50; go 20 times and it drops to $2.50. Next to an example $15 day pass, the membership comes out cheaper from about 4 visits a month (50 ÷ 15 ≈ 3.3). Sign-up fees, annual fees and contract terms vary and are not included.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #gym #costpervisit #personalfinance #money",
    tags: ["gym membership cost per visit", "is a gym membership worth it", "cost per use", "budgeting math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-20) — kuyruğun başında.
  {
    id: "wealth-yearly-vs-monthly",
    channel: "wealth",
    episode: "wealth-yearly-vs-monthly",
    title: "Pay $1,200 Yearly or $110 Monthly? The Hidden Rate",
    description:
      "Example prices, not a specific company: a yearly plan costs $1,200 upfront, or $110 a month. Twelve monthly payments add up to $1,320 — $120 more. Paying monthly is like borrowing the part you haven't paid yet, so that $120 acts as interest. With each monthly payment due at the start of the month, the rate that balances the two works out to about 21% a year (APR). Upfront only comes out ahead if you would really keep the plan for all 12 months — the option to cancel early has value of its own. No taxes or fees included.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #subscriptions #interestrate #personalfinance #money",
    tags: ["pay yearly or monthly", "annual vs monthly subscription", "hidden interest rate", "subscription math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-19, tur 3) — kuyruğun başında.
  {
    id: "wealth-4-vs-6-withdrawal",
    channel: "wealth",
    episode: "wealth-4-vs-6-withdrawal",
    title: "$1M at 4% vs 6% a Year: How Long It Lasts",
    description:
      "Example math with assumptions: you retire with $1,000,000, it earns a steady 3% a year after inflation, and you withdraw a fixed amount each year that rises with prices (shown in today's dollars). Withdraw 6% — $60,000 a year — and it runs out in about 23 years. Withdraw 4% — $40,000 a year — and it lasts about 47 years. A third less income buys roughly twice the time, because growth keeps refilling the pot while the balance stays larger. Real returns swing from year to year, and losses in the first years of retirement hurt the most (sequence risk). No taxes or fees included.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #retirement #4percentrule #investing #personalfinance",
    tags: ["4 percent rule", "how long will 1 million last", "retirement withdrawal math", "safe withdrawal rate", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-19, tur 2) — kuyruğun başında.
  {
    id: "wealth-bnpl-late-fee",
    channel: "wealth",
    episode: "wealth-bnpl-late-fee",
    title: "Buy Now, Pay Later: What One Missed Payment Costs",
    description:
      "Example plan, not a specific provider: a $200 purchase split into four $50 payments every two weeks, with no interest if every payment is on time. Miss one and an example $7 late fee is added — $207 total. You owed $150, then $100, then $50, two weeks each, so that $7 works out to about a 61% simple annual rate on what you owed. A card at an assumed 22% APR would charge about $2.53 on the same balances. Real late fees, caps and rules vary by provider and state; a missed payment can also bring other consequences, depending on the provider.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #buynowpaylater #latefee #personalfinance #money",
    tags: ["buy now pay later", "bnpl late fee", "pay in 4 math", "late fee interest rate", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-19) — kuyruğun başında.
  {
    id: "wealth-tax-now-vs-later",
    channel: "wealth",
    episode: "wealth-tax-now-vs-later",
    title: "Pay Tax on Savings Now or Later? The Math",
    description:
      "Example only, with assumed numbers: $6,000 of pay, an assumed 7% a year for 30 years, a 22% tax rate now and 12% at withdrawal. Tax now (Roth-style): pay 22% first, invest $4,680, and it grows to about $35,626 with no tax later. Tax later (traditional): invest all $6,000, it grows to about $45,674, then 12% tax (about $5,481) leaves about $40,193. If both rates were 22%, traditional would also leave exactly $35,626 — the order of multiplying doesn't matter. So the comparison comes down to your tax rate now versus later. Ignores contribution limits, employer matches, state taxes and account rules; returns are not guaranteed. Not tax advice.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #roth #retirement #taxes #personalfinance",
    tags: ["roth vs traditional", "tax now or later", "retirement account math", "roth ira explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-dca-through-dip",
    channel: "wealth",
    episode: "wealth-dca-through-dip",
    title: "$500 a Month Through a Price Dip: What Happens?",
    description:
      "Example prices (not real data or a prediction): a share goes $50, $40, $25, $25, $40, $50 over six months, and you put in $500 every month. Because the same $500 buys more shares when the price is low, you end up with 85 shares for $3,000 — an average cost of about $35.29 a share, below the $38.33 average price. When the price is back at $50, those shares are worth $4,250, even though the price only returned to where it started. This only works out if the price actually comes back; if it stays down, the investment is worth less than you put in. No fees or taxes included.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #investing #dollarcostaveraging #stockmarket #personalfinance",
    tags: ["dollar cost averaging", "investing through a dip", "average cost per share", "investing math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-18, tur 3) — kuyruğun başında.
  {
    id: "wealth-deductible-500-vs-2000",
    channel: "wealth",
    episode: "wealth-deductible-500-vs-2000",
    title: "$500 vs $2,000 Deductible: When Does It Pay?",
    description:
      "Same car, two example premiums (not real quotes): $1,800 a year with a $500 deductible, $1,500 a year with a $2,000 deductible. The high deductible saves $300 a year — $1,500 over five years. But one claim costs $1,500 more out of pocket ($2,000 instead of $500). So with exactly one claim in five years, both cost $9,500 — a tie. With no claims the $2,000 plan comes out $1,500 ahead; with two claims the $500 plan does. A high deductible also means having that cash available when something happens. Ignores premium changes after a claim; real premiums and deductible options vary widely.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #carinsurance #deductible #personalfinance #money",
    tags: ["insurance deductible", "500 vs 2000 deductible", "car insurance math", "high deductible", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-18, tur 2) — kuyruğun başında.
  {
    id: "wealth-rewards-vs-interest",
    channel: "wealth",
    episode: "wealth-rewards-vs-interest",
    title: "2% Cash Back vs 22% APR: Who Wins?",
    description:
      "Spend $1,000 on a card with 2% cash back and you earn $20. Pay the full bill by the due date and there's no interest, so the $20 is yours. Carry the balance at an assumed 22% APR instead, and one month of interest is about $18; by month two it's about $37 — more than the reward — and after a year with no payments it's about $244. Simplified: monthly compounding (real cards usually compound daily) and minimum payments not shown. Rates, rewards and grace periods vary by card.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #creditcard #cashback #interest #personalfinance",
    tags: ["cash back vs interest", "credit card rewards", "carrying a balance", "credit card interest math", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-raise-vs-inflation",
    channel: "wealth",
    episode: "wealth-raise-vs-inflation",
    title: "Why a 2% Raise Can Leave You Poorer",
    description:
      "Example: a $60,000 salary gets a 2% raise every year while prices rise 4% a year (both assumed). After five raises the paycheck reads about $66,245 — but prices are up about 22% (1.04^5 ≈ 1.217). In today's dollars that pay buys what about $54,448 used to: (1.02 ÷ 1.04)^5 ≈ 0.91, roughly 9% less buying power. On screen, $60,000 buys 10 baskets of today's goods; five years later the bigger paycheck buys about 9.1. To simply keep up, a raise has to at least match inflation. Real raises and inflation rates vary from year to year.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #inflation #salary #personalfinance #money",
    tags: ["raise vs inflation", "real wages", "purchasing power", "inflation math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-18) — kuyruğun başında.
  {
    id: "wealth-balance-transfer",
    channel: "wealth",
    episode: "wealth-balance-transfer",
    title: "Is a 0% Balance Transfer Worth the 3% Fee?",
    description:
      "Move $5,000 of card debt to a card offering 0% for 12 months with a 3% transfer fee ($150), and pay the same $429 a month on either path. On the 0% card the balance is gone in 12 months and the whole cost is the $150 fee. Left on the old card at an assumed 24% APR, the same payment takes 14 months and about $750 in interest — so the transfer saves roughly $600 here. If the promo balance isn't paid off in time, what's left usually moves to the card's regular rate, which can be high. Terms, fees and rates vary by card.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #creditcard #balancetransfer #debt #personalfinance",
    tags: ["balance transfer", "0 percent apr card", "balance transfer fee", "credit card debt math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-17, tur 3) — kuyruğun başında.
  {
    id: "wealth-overdraft-coffee",
    channel: "wealth",
    episode: "wealth-overdraft-coffee",
    title: "The $5 Coffee That Costs $40: Overdraft Math",
    description:
      "Buy a $5 coffee with $0 in your account and the bank may cover it — then charge an overdraft fee. CFPB research found a typical fee of about $35, so the coffee now costs $40, eight times the price. Treat that fee like interest on a $5 loan paid back in 3 days (the way the CFPB framed it in its overdraft research): $35 ÷ $5 = 700% for 3 days, or roughly 85,000% as an annual rate. Fees, grace rules and buffers vary by bank, and many banks now charge less or nothing.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #overdraft #bankfees #personalfinance #money",
    tags: ["overdraft fee", "overdraft apr", "bank fees explained", "personal finance math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-17, tur 2) — kuyruğun başında.
  {
    id: "wealth-deferred-interest-promo",
    channel: "wealth",
    episode: "wealth-deferred-interest-promo",
    title: "$1 Short on a 0% Promo: The $325 Surprise",
    description:
      "\"0% for 12 months if paid in full\" is often a deferred-interest deal. Per the CFPB, if the promo balance isn't paid in full by the deadline, interest is charged back to the purchase date on the whole original amount — a true 0% intro APR doesn't do that. Example: a $2,000 purchase, 12 payments of $166.58, leaving $1.04 at the deadline. At an assumed 29.99% APR, a simplified monthly calculation puts the back interest at about $325, landing all at once. Issuers calculate on daily balances, so real figures differ; rates vary by card.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #creditcard #deferredinterest #personalfinance #money",
    tags: ["deferred interest", "0 percent promo", "paid in full", "credit card interest math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-17) — kuyruğun başında.
  {
    id: "wealth-5-vs-20-down",
    channel: "wealth",
    episode: "wealth-5-vs-20-down",
    title: "5% vs 20% Down on a $350K Home",
    description:
      "The same $350,000 house, two down payments, at an assumed 6.5% 30-year fixed rate for both. 5% down ($17,500) means a $332,500 loan and about $2,102 a month in principal and interest. 20% down ($70,000) means a $280,000 loan and about $1,770 a month — about $332 less. With under 20% down, most conventional loans also add private mortgage insurance (PMI), estimated here at about 0.5–1% of the loan a year, or roughly $140–$280 a month; per the CFPB it can be cancelled once you reach 20% equity. The trade-off: 20% down needs $52,500 more cash up front. Taxes, insurance and closing costs not included; rates and PMI vary.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #mortgage #downpayment #homebuying #personalfinance",
    tags: ["5 vs 20 percent down", "down payment", "pmi explained", "mortgage payment math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-15) — kuyruğun başında.
  {
    id: "wealth-student-loan-extra-100",
    channel: "wealth",
    episode: "wealth-student-loan-extra-100",
    title: "$100 Extra on a $30K Student Loan",
    description:
      "The same $30,000 student loan at an assumed 6.5% fixed rate, paid two ways. On the standard 10-year plan the payment is about $341 a month and total interest is about $10,877. Add $100 a month that goes straight to the principal, and the loan is paid off in about 7 years and 2 months, with about $7,530 of interest — roughly $3,350 saved and almost 3 years sooner. Standard amortization math; your rate, plan and how your servicer applies extra payments can differ.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #studentloans #debt #interest #personalfinance",
    tags: ["student loan extra payment", "pay off student loans faster", "student loan interest", "extra 100 a month", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-14, tur 3) — kuyruğun başında.
  {
    id: "wealth-jackpot-lump-vs-yearly",
    channel: "wealth",
    episode: "wealth-jackpot-lump-vs-yearly",
    title: "Why a $1M Prize Over 30 Years Is Worth Less",
    description:
      "A $1,000,000 prize paid as 30 equal yearly payments is about $33,333 a year. Money you get later is worth less today, because money you have now could grow in the meantime. Discounted at an assumed 5% a year, the final payment is worth only about $8,100 today, and all 30 together are worth about $538,000 today (about $599,000 at 4%, $673,000 at 3%), before taxes. Simplified model: real lottery annuities can use payments that grow each year, and the cash option is set by the lottery. Time-value-of-money math only.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #moneymath #timevalueofmoney #lottery #personalfinance",
    tags: ["lump sum vs annuity", "time value of money", "present value explained", "lottery annuity math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-14, tur 2) — kuyruğun başında.
  {
    id: "wealth-15-vs-30-mortgage",
    channel: "wealth",
    episode: "wealth-15-vs-30-mortgage",
    title: "15-Year vs 30-Year Mortgage on $300K",
    description:
      "The same $300,000 loan, two terms. Rates are assumptions for illustration (15-year loans usually price below 30-year ones; check Freddie Mac's weekly PMMS survey for current averages): 5.75% for 15 years and 6.5% for 30 years. 15-year: about $2,491 a month and about $148,400 in total interest. 30-year: about $1,896 a month — $595 less — but about $382,600 in total interest. The shorter loan keeps roughly $234,200 of interest in your pocket, in exchange for a higher monthly payment. Standard amortization math; excludes taxes, insurance and fees.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #mortgage #homebuying #interest #personalfinance",
    tags: ["15 vs 30 year mortgage", "mortgage interest", "total interest paid", "home loan math", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-14) — kuyruğun başında.
  {
    id: "wealth-why-prices-rise",
    channel: "wealth",
    episode: "wealth-why-prices-rise",
    title: "Why Do Prices Keep Rising Every Year?",
    description:
      "Inflation is a rise in the average level of prices — in the US it's tracked by the BLS Consumer Price Index, a basket of everyday goods and services. Two textbook drivers: demand (people want to buy more than businesses can supply) and costs (when energy, materials or wages cost more, businesses pass some of it on); expectations matter too. The Federal Reserve aims for about 2% inflation a year over the long run, mainly by adjusting interest rates. Even at a steady 2%, prices double in about 35 years: $100 becomes about $200 (1.02^35 ≈ 2). Simplified model; viewer request.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #inflation #prices #economics #personalfinance",
    tags: ["why prices rise", "inflation explained", "what causes inflation", "federal reserve 2 percent", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-13, tur 3) — kuyruğun başında.
  {
    id: "wealth-bonus-spent-vs-invested",
    channel: "wealth",
    episode: "wealth-bonus-spent-vs-invested",
    title: "Spend or Invest a $10K Bonus at 25?",
    description:
      "Two copies of the same $10,000 bonus at age 25. Spent, it buys something nice today and then it's gone. Invested at an assumed 7% average yearly return, it roughly doubles every ten years — about $19,700 at 35, $38,700 at 45, $76,100 at 55 — and reaches about $149,700 at 65 (10,000 × 1.07^40, before taxes, fees and inflation). Returns aren't guaranteed and markets do fall.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #investing #compoundinterest #bonus #personalfinance",
    tags: ["invest a bonus", "compound interest", "investing at 25", "spend vs invest", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-13, tur 2) — kuyruğun başında.
  {
    id: "wealth-mortgage-biweekly",
    channel: "wealth",
    episode: "wealth-biweekly-mortgage",
    title: "Pay Your Mortgage Every 2 Weeks: What Changes?",
    description:
      "A $300,000 mortgage at 6.5% for 30 years costs about $1,896 a month and about $382,600 in total interest. Pay half of that every two weeks instead and you make 26 half-payments a year — 13 full payments, not 12. If the extra goes to principal, the loan is paid off in about 24 years and you save roughly $87,000 in interest (approximate; assumes no program fees and fixed rate). Check that your lender applies extra payments to principal.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #mortgage #biweekly #interest #personalfinance",
    tags: ["biweekly mortgage", "mortgage payoff", "extra mortgage payment", "mortgage interest", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-13) — kuyruğun başında.
  {
    id: "wealth-payday-loan-400",
    channel: "wealth",
    episode: "wealth-payday-loan-400",
    title: "What a $400 Payday Loan Really Costs",
    description:
      "A typical payday loan fee is $15 per $100 borrowed for two weeks (CFPB example). On $400 that's $60 — about 391% as an annual percentage rate. Can't repay? Rolling it over means paying another $60 while the full $400 stays due. Five rollovers over ten weeks: $300 in fees, and you still owe $400.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #paydayloan #debt #apr #personalfinance",
    tags: ["payday loan", "payday loan APR", "loan rollover", "debt trap", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-car-loan-72-vs-48",
    channel: "wealth",
    episode: "wealth-car-loan-72-vs-48",
    title: "72-Month vs 48-Month Car Loan: Hidden Cost",
    description:
      "Same $30,000 car, same 8% APR. A 48-month loan costs about $732 a month and $5,155 in total interest. Stretch it to 72 months and the payment drops to about $526 — but total interest rises to about $7,872. That's roughly $2,717 more and two extra years of payments.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #carloan #carbuying #interest #personalfinance",
    tags: ["car loan", "72 month car loan", "auto loan interest", "car payment", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-12, acil) — kuyruğun başında.
  {
    id: "wealth-invest-25-vs-35",
    channel: "wealth",
    episode: "wealth-invest-25-vs-35",
    title: "Start Investing at 25 or 35? The Real Cost",
    description:
      "Two people invest the same $300 a month until 65 at an assumed 7%. Start at 25: $144,000 in, about $787,444 at 65. Start at 35: $108,000 in, about $365,991. Waiting ten years costs roughly $421,000 — far more than the $36,000 of missed deposits.\n\n(Educational math visualization only — not financial advice. Returns are assumed, not guaranteed.)\n\n#shorts #investing #compoundinterest #retirement #personalfinance",
    tags: ["start investing early", "compound interest", "investing at 25", "retirement math", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-lose-50-gain-50",
    channel: "wealth",
    episode: "wealth-lose-50-gain-50",
    title: "Down 50%, Then Up 50% — Are You Even?",
    description:
      "$10,000 drops 50% to $5,000. Then it gains 50% — but 50% of $5,000 is only $2,500, so you're at $7,500, still down 25%. A 50% loss needs a 100% gain to fully recover. Percentages don't cancel out.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #investing #stockmarket #money #personalfinance",
    tags: ["lose 50 gain 50", "investment losses", "percentage math", "stock market", "shorts"],
    categoryId: "27",
  },
  // "What Happens If…" Batch 3 (2026-12-10) — stok takviyesi: kuyruğun başında, önce bunlar yayınlanır.
  {
    id: "wealth-tax-refund-invested",
    channel: "wealth",
    episode: "wealth-tax-refund-invested",
    title: "What If You Invest Every Tax Refund?",
    description:
      "Invest a $3,000 tax refund every year at an assumed 7%: after 10 years you've put in $30,000 and it's worth about $41,449. After 20 years: $60,000 in, about $122,986. After 30 years: $90,000 in, about $283,382. Same refund — different habit.\n\n(Educational math visualization only — not financial advice. Returns are assumed, not guaranteed.)\n\n#shorts #taxrefund #investing #compounding #personalfinance",
    tags: ["tax refund", "invest tax refund", "compound interest", "personal finance", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-car-repair-credit-card",
    channel: "wealth",
    episode: "wealth-car-repair-credit-card",
    title: "A $1,200 Car Repair on a 24% Credit Card",
    description:
      "Put a $1,200 car repair on a 24% APR card and pay $50 a month: it takes 34 months, you pay $1,651.12 in total, and $451.12 of that is interest. Pay $150 a month instead: 9 months and about $121 of interest.\n\n(Educational math visualization only — not financial advice. Assumes 2% monthly interest and no new charges.)\n\n#shorts #creditcard #debt #interest #personalfinance",
    tags: ["credit card interest", "car repair", "minimum payment", "debt payoff", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-raise-invested",
    channel: "wealth",
    episode: "wealth-raise-invested",
    title: "What If You Invest Your Raise Instead?",
    description:
      "Say a raise adds $7,000 a year after tax. Spend it, and nothing is left. Invest it every year at an assumed 7%: about $96,715 after 10 years, $286,968 after 20, and $661,226 after 30. Your lifestyle never noticed the raise — your future did.\n\n(Educational math visualization only — not financial advice. Returns are assumed, not guaranteed.)\n\n#shorts #raise #investing #lifestylecreep #personalfinance",
    tags: ["invest your raise", "lifestyle creep", "compound interest", "personal finance", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-coffee-30-years",
    channel: "wealth",
    episode: "wealth-coffee-30-years",
    title: "Your $5 Coffee Costs $172,000 Over 30 Years. Here's the Math #shorts",
    description:
      "$5 a day is $1,825 a year. Invested at 7% instead, that becomes about $25,215 after 10 years, $74,817 after 20 and $172,391 after 30. Not a reason to skip coffee — a reason to know what daily habits really cost.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #compoundinterest #investing #personalfinance",
    tags: ["compound interest", "latte factor", "investing", "wealth mechanics", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-one-percent-fee",
    channel: "wealth",
    episode: "wealth-one-percent-fee",
    title: "A 1% Fee Sounds Tiny. Over 30 Years It Costs $187,000 #shorts",
    description:
      "Two $100,000 portfolios, 30 years, 7% returns. One pays a 1% yearly fee, so it grows at 6%: about $574,349 instead of $761,226 — a $186,876 gap, roughly a quarter of the final balance. Fees compound too.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #investing #fees #compoundinterest",
    tags: ["investment fees", "expense ratio", "compound interest", "wealth mechanics", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-compound-20-vs-35",
    channel: "wealth",
    episode: "wealth-compound-20-vs-35",
    title: "$100/Mo at Age 20 vs $500/Mo at Age 35: Who Wins? #shorts",
    description:
      "Time beats money in compound math: investing just $100/month starting at 20 outperforms $500/month starting at 35 by hundreds of thousands of dollars — while contributing 3x less cash.\n\n(Educational math simulation only — not financial advice.)\n\n#shorts #compoundinterest #personalfinance #investing",
    tags: ["compound interest", "investing math", "personal finance", "wealth mechanics", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-inflation-erosion",
    channel: "wealth",
    episode: "wealth-inflation-erosion",
    title: "Why $10,000 Sitting in Cash Quietly Loses Half Its Power #shorts",
    description:
      "At 3.8% annual inflation, $10,000 in cash still says $10,000 on paper — yet loses over half its real purchasing power in 20 years while invested capital compounds upward.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #inflation #money #finance",
    tags: ["inflation explained", "purchasing power", "personal finance", "wealth math", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-tax-brackets-myth",
    channel: "wealth",
    episode: "wealth-tax-brackets-myth",
    title: "The Tax Bracket Myth That Costs People Thousands #shorts",
    description:
      "Can a raise ever make you take home LESS money? No — marginal tax brackets work like separate buckets. Watch how ONLY your top dollars get taxed at the higher rate.\n\n#shorts #taxbrackets #money #personalfinance",
    tags: ["tax brackets", "marginal tax", "personal finance", "money myth", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-luxury-vs-assets",
    channel: "wealth",
    episode: "wealth-luxury-vs-assets",
    title: "Same $30,000. Luxury First vs Assets First (5-Year Result) #shorts",
    description:
      "Two people start with $30,000: one buys a brand-new car that drops to $11,200 in 5 years, while the other buys a cash-flowing asset that grows to $48,500 and funds the car later.\n\n(Educational math simulation only — not financial advice.)\n\n#shorts #wealth #assets #personalfinance",
    tags: ["luxury vs assets", "assets vs liabilities", "personal finance", "wealth mechanics", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-50-30-20-rule",
    channel: "wealth",
    episode: "wealth-50-30-20-rule",
    title: "The 50/30/20 Money Split That Builds Wealth on Any Salary #shorts",
    description:
      "Split every paycheck into 50% Needs, 30% Wants, and 20% Future — and watch how investing just $1,000/month compounds to $759,000 in 20 years even if your salary never changes.\n\n(Educational math simulation only — not financial advice.)\n\n#shorts #budgeting #personalfinance #wealth",
    tags: ["50 30 20 rule", "budgeting", "compound interest", "personal finance", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-credit-card-trap",
    channel: "wealth",
    episode: "wealth-credit-card-trap",
    title: "Why Paying the Minimum on a $5,000 Credit Card Takes 16 Years #shorts",
    description:
      "At 24% APR, minimum payments barely dent your balance because interest refills the tank every single month. Adding just $100/mo extra cuts 12+ years and $6,300+ in interest.\n\n(Educational math simulation only — not financial advice.)\n\n#shorts #creditcard #debtfree #personalfinance",
    tags: ["credit card debt", "minimum payment trap", "24% apr", "personal finance", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-rule-of-72",
    channel: "wealth",
    episode: "wealth-rule-of-72",
    title: "The 3-Second Math Trick That Predicts When Your Money Doubles #shorts",
    description:
      "Divide 72 by your annual return rate to know instantly when your money doubles: 1% takes 72 years, 4% takes 18 years, and 9% doubles every 8 years — turning $10K into $157K in 32 years.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #ruleof72 #investing #compoundinterest",
    tags: ["rule of 72", "compound math", "investing", "wealth mechanics", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-rent-vs-buy-math",
    channel: "wealth",
    episode: "wealth-rent-vs-buy-math",
    title: "Renting vs Buying a $400,000 House: The Hidden Math #shorts",
    description:
      "Most people compare rent only to a mortgage payment — ignoring interest, property taxes, maintenance, and the opportunity cost of an $80,000 down payment. Watch where the real break-even crossover happens.\n\n(Educational math simulation only — not financial advice.)\n\n#shorts #rentvsbuy #realestate #personalfinance",
    tags: ["rent vs buy", "mortgage math", "home buying", "personal finance", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-dividend-snowball",
    channel: "wealth",
    episode: "wealth-dividend-snowball",
    title: "How a Dividend Snowball Quietly Replaces Your Paycheck #shorts",
    description:
      "When dividends automatically buy more shares (DRIP), every payout generates its own future payouts — turning a tiny $150/year trickle into $18,000+/year passive income over 30 years.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #dividends #passiveincome #investing",
    tags: ["dividend snowball", "drip investing", "passive income", "compound interest", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-sp500-30-years",
    channel: "wealth",
    episode: "wealth-sp500-30-years",
    title: "What Happened to $10,000 in the S&P 500 Through Every Crash #shorts",
    description:
      "2000 Dot-Com (-45%), 2008 Crisis (-50%), 2020 Crash (-34%): panic sellers locked in losses while staying invested turned $10,000 into $170,000+ over 30 years.\n\n(Educational historical math visualization only — not financial advice.)\n\n#shorts #sp500 #stockmarket #investing",
    tags: ["sp500", "stock market crash", "long term investing", "index funds", "shorts"],
    categoryId: "27",
  },

  // ── BIO MECHANICS ($8–$14 RPM) ──
  // Curiosity-first episodes (question hook → open loop → mechanism → payoff) publish before the older queue.
  // Stok (2026-12-22, tur 2) — kuyruğun başında.
  {
    id: "bio-rub-eyes-stars",
    channel: "bio",
    episode: "bio-rub-eyes-stars",
    title: "Why You See Stars When You Rub Your Eyes",
    description:
      "At the back of your eye, the retina is lined with cells that turn light into nerve signals and send them along the optic nerve to your brain. When you press on or rub your closed eyes, the pressure squeezes and stretches the eyeball and mechanically triggers those retinal cells — so they send signals even though no light is coming in. Your brain treats any signal from the retina as light, so you see colored spots, rings and sparkles called pressure phosphenes. The exact cell-level mechanism is still studied; shown simplified. Eye cutaway not to scale, cells enlarged, \"what you see\" panel illustrative. Seeing flashes of light without pressing on your eyes is a reason to see a doctor.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #eyes #vision #biology #science",
    tags: ["why do you see stars when you rub your eyes", "pressure phosphenes", "retina explained", "eye biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-22) — kuyruğun başında.
  {
    id: "bio-sweat-cooling",
    channel: "bio",
    episode: "bio-sweat-cooling",
    title: "How Sweat Actually Cools You Down",
    description:
      "Your skin holds millions of sweat glands — estimates range from roughly 2 to 4 million. Each is a coiled tube deep in the skin with a duct that opens at a pore, and it pushes mostly water onto the surface. The water itself doesn't cool you; evaporation does. Turning liquid water into vapor takes energy, so every molecule that escapes into the air carries heat away from your skin (about 2.4 kJ for each gram that evaporates). In humid air, which already holds a lot of water vapor, sweat evaporates slowly — it drips off instead, and you stay hot. Skin block simplified and not to scale; three glands shown; blood vessels, nerves and hair not shown. Feeling dizzy, confused or faint in the heat is a reason to get somewhere cool and see a doctor.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #sweat #biology #heat #science",
    tags: ["how does sweating cool you", "why do we sweat", "evaporative cooling body", "sweat glands", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-21, tur 2) — kuyruğun başında.
  {
    id: "bio-fever-thermostat",
    channel: "bio",
    episode: "bio-fever-thermostat",
    title: "Why a Fever Gives You Chills First",
    description:
      "When you have an infection, your immune system releases signalling molecules (pyrogens) that act on the hypothalamus, the part of the brain that works like the body's thermostat. It raises the temperature set point — in this example from 37 °C (98.6 °F) to 39 °C (102.2 °F). Your actual temperature is now below the new setting, so you feel cold: you shiver to make heat, get chills, and blood vessels in the skin narrow to hold heat in. When the set point drops back, your temperature is above it, so you feel hot and sweat to shed the extra heat. Example numbers; head and brain simplified and not to scale; time sped up; signalling chain simplified. A very high fever, or one that lasts, is a reason to see a doctor.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #fever #biology #immunesystem #science",
    tags: ["why do you get chills with a fever", "how fever works", "hypothalamus set point", "fever biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-21) — kuyruğun başında.
  {
    id: "bio-hair-turns-gray",
    channel: "bio",
    episode: "bio-hair-turns-gray",
    title: "Why Your Hair Turns Gray",
    description:
      "Each hair grows from a follicle, a small pocket in your skin. At its base, pigment cells called melanocytes pass melanin — the pigment that gives hair its color — into the cells that become the growing hair. Over the years the supply of working pigment cells, which is renewed from stem cells in the follicle, slowly runs down or stops working. New hair then grows with less melanin, so it looks gray, and with none, it looks white — while the older part of the hair keeps its color. When it starts is mostly down to your genes. One hair shown as a simplified cutaway, time hugely sped up, stem cells not shown. Sudden, patchy hair or color changes are a reason to see a doctor.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #hair #grayhair #biology #science",
    tags: ["why does hair turn gray", "gray hair science", "melanin hair", "hair follicle biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-20, tur 3) — kuyruğun başında.
  {
    id: "bio-runny-nose-cold",
    channel: "bio",
    episode: "bio-runny-nose-cold",
    title: "Why Your Nose Runs When It's Cold Outside",
    description:
      "Your nose warms and moistens the air you breathe in before it goes deeper, using curled ridges called turbinates for extra surface. Cold, dry air also triggers nerves that tell glands in the nose to release extra watery mucus — a reflex sometimes called skier's nose. Then, when you breathe out, warm, wet air hits the cold tip of your nose and some of its water condenses, like breath on a cold window. The two together make that clear drip. Shown as a simplified side cutaway, not to scale; the sinuses are not shown and amounts are not measured. Thick or colored mucus, a fever, or symptoms that don't go away mean see a doctor.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #runnynose #cold #biology #science",
    tags: ["why does my nose run in the cold", "runny nose cold weather", "skier's nose", "nose biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-20, tur 2) — kuyruğun başında.
  {
    id: "bio-ears-ringing-concert",
    channel: "bio",
    episode: "bio-ears-ringing-concert",
    title: "Why Your Ears Ring After a Loud Concert",
    description:
      "Sound travels into the cochlea, a fluid-filled spiral in your inner ear (drawn uncoiled here). Waves ripple along a membrane inside, and rows of hair cells on it bend their tiny bristles with each vibration, sending signals up the hearing nerve to the brain. Very loud sound can overbend and stress those hair cells, and stressed cells can misfire — so you hear ringing (tinnitus) even when the room is quiet. According to the NIDCD, long or repeated exposure to sounds at or above 85 decibels can cause hearing loss, and damaged hair cells in humans don't grow back. Cells, bend angles and wave sizes are a simplified schematic, not to scale; the middle ear is not shown. Ringing that doesn't go away, or any change in your hearing, means see a doctor.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #hearing #tinnitus #biology #science",
    tags: ["why do my ears ring after a concert", "tinnitus", "hair cells cochlea", "hearing biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-20) — kuyruğun başında.
  {
    id: "bio-ice-cream-teeth",
    channel: "bio",
    episode: "bio-ice-cream-teeth",
    title: "Why Ice Cream Makes Some Teeth Hurt",
    description:
      "Enamel is the hard outer shell of a tooth's crown. Underneath it, dentin is packed with microscopic fluid-filled tubules that run toward the pulp, where the nerve is. When enamel wears thin or gums pull back, root dentin is exposed and those tubules open to the mouth. The leading explanation, the hydrodynamic theory (Brännström), says cold makes the fluid in the open tubules move suddenly — and nerve endings at the pulp end sense that movement as a sharp, short pain. Tooth, tubules and gum are shown as a simplified schematic, not to scale; tubules are drawn far larger and fewer than real; cementum and bone are not shown. Lasting or worsening tooth pain means see a dentist or doctor.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #teeth #sensitiveteeth #biology #science",
    tags: ["why do my teeth hurt with cold", "sensitive teeth", "dentin tubules", "hydrodynamic theory", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-19, tur 3) — kuyruğun başında.
  {
    id: "bio-cant-tickle-yourself",
    channel: "bio",
    episode: "bio-cant-tickle-yourself",
    title: "Why You Can't Tickle Yourself",
    description:
      "When you move your hand, your brain sends a move command to your muscles and a copy of that command to the cerebellum. The cerebellum uses it to predict the touch your own movement will cause, and predicted touch gets turned down — so your own tickle feels weak. A touch from outside can't be predicted, so it arrives at full strength. In experiments where people tickled their own palm through a robot, adding a delay of about 0.2 seconds made it feel more tickly (Blakemore, Wolpert & Frith, 1998 and 2000). Feeling levels are qualitative; brain, nerve paths and skin shown as a simplified schematic, not to scale. Questions about numbness or changes in touch sensation mean see a doctor.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #tickle #brain #biology #science",
    tags: ["why can't you tickle yourself", "tickling science", "cerebellum prediction", "brain biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-19, tur 2) — kuyruğun başında.
  {
    id: "bio-cut-scab",
    channel: "bio",
    episode: "bio-cut-scab",
    title: "Why a Cut Turns Into a Scab",
    description:
      "When a small cut breaks a tiny blood vessel, platelets stick to the torn edges and clump into a plug. Clotting proteins then make fibrin threads that weave a net and trap red blood cells — that's a clot. At the surface the clot dries and hardens into a scab, which covers the wound while new skin grows underneath. Once the skin has rebuilt, the scab falls off (MedlinePlus; Cleveland Clinic). Typical times are rough: bleeding from a small cut stops within minutes, the scab forms over hours, new skin takes days to weeks. Cross-section with cells enlarged; white blood cells and nerves not shown; not to scale. A cut that won't stop bleeding, is deep, or looks infected means see a doctor.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #scab #woundhealing #biology #science",
    tags: ["why do cuts scab", "how scabs form", "blood clotting", "wound healing biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-19) — kuyruğun başında.
  {
    id: "bio-stomach-growl",
    channel: "bio",
    episode: "bio-stomach-growl",
    title: "Why Your Stomach Growls (Even When You're Full)",
    description:
      "The growl comes from your gut wall. Rings of muscle in your stomach and small intestine squeeze in waves (peristalsis), pushing food, fluid and gas along — and gas and fluid forced through the narrowed spot make the rumble. When your gut is empty, a cleanup wave pattern sweeps through roughly every 1.5 to 2 hours, and with nothing to dampen it the noise is louder. It still happens after a meal; food just muffles it (Library of Congress, Everyday Mysteries). Gut shown as one simplified tube section with the wave sped up; nerves and hormones not shown; not to scale. Ongoing belly pain, bloating or other changes that worry you mean see a doctor.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #stomachgrowl #digestion #biology #science",
    tags: ["why does my stomach growl", "stomach growling", "borborygmi", "digestion biology", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-space-no-suit",
    channel: "bio",
    episode: "bio-space-no-suit",
    title: "What Happens to You in Space Without a Suit",
    description:
      "You wouldn't explode. With almost no outside pressure, oxygen moves out of your lungs and blood instead of in, so your brain runs short fast — NASA puts useful consciousness at only about 10 to 15 seconds. Water in your tissues starts turning to vapor and your body swells, but your skin holds it together. In a 1966 NASA vacuum-chamber accident in Houston, a test subject whose suit lost pressure stayed conscious for about 14 seconds and recovered once the chamber was repressurized. Shown as a simplified figure in a vacuum chamber; swelling illustrative and time counter sped up; circulation, nerves and other organs not shown; not to scale. Questions about pressure-related symptoms (diving, flying) mean see a doctor.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #space #vacuum #biology #science",
    tags: ["space without a suit", "human body in vacuum", "what happens in space", "space biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-18, tur 3) — kuyruğun başında.
  {
    id: "bio-recorded-voice",
    channel: "bio",
    episode: "bio-recorded-voice",
    title: "Why Your Voice Sounds Weird on a Recording",
    description:
      "When you speak, your voice reaches your inner ear by two paths. One goes through the air — out of your mouth, around your head and into your ear canal. The other shakes through the bones of your skull straight to the inner ear. The bone path carries relatively more of the deeper tones, so the voice in your head sounds fuller and lower. A microphone only catches the air path — the voice everyone else hears — so a recording sounds higher and thinner to you. Spectrum bars are illustrative, not measurements; middle ear and nerves not shown; simplified. Sudden changes in your hearing mean see a doctor.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #voice #hearing #biology #science",
    tags: ["why does my voice sound different recorded", "bone conduction", "recorded voice", "hearing biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-18, tur 2) — kuyruğun başında.
  {
    id: "bio-wrinkly-fingers",
    channel: "bio",
    episode: "bio-wrinkly-fingers",
    title: "Why Your Fingers Wrinkle in the Bath",
    description:
      "Bath wrinkles aren't just soggy skin — your nerves make them. As water seeps into the fingertip skin, nerves signal the tiny blood vessels in the pad to narrow. With less blood, the soft tissue under the skin loses volume, and the tightly anchored skin buckles into wrinkles. That's why a finger whose nerve has been cut doesn't wrinkle at all — doctors have known this since the 1930s and have used it as a test of nerve function. Why we evolved it isn't settled; one hypothesis is better grip on wet objects. Bone, nail and sweat glands not shown; enlarged and simplified. Numbness or color changes in your fingers that don't go away mean see a doctor.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #wrinklyfingers #nerves #biology #science",
    tags: ["why fingers wrinkle in water", "pruney fingers", "wrinkly fingers bath", "nervous system biology", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-onion-tears",
    channel: "bio",
    episode: "bio-onion-tears",
    title: "Why Cutting an Onion Makes You Cry",
    description:
      "An onion keeps two sets of chemicals apart inside its cells: sulfur compounds and an enzyme. A knife breaks the cells open, they mix, and a second enzyme turns the result into an irritating gas called syn-propanethial-S-oxide. The gas drifts up and stimulates nerve endings on the surface of your eye; your brain answers with reflex tears from the tear glands that wash the irritant away (Imai et al., Nature 2002; Library of Congress). Gas molecules enlarged; eyelids, face and brain not shown; simplified, not to scale. Eye pain or irritation that doesn't go away means see a doctor.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #onion #tears #biology #science",
    tags: ["why onions make you cry", "onion tears", "syn-propanethial-s-oxide", "eye biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-18) — kuyruğun başında.
  {
    id: "bio-funny-bone",
    channel: "bio",
    episode: "bio-funny-bone",
    title: "Your Funny Bone Isn't a Bone",
    description:
      "The \"funny bone\" is not a bone. It's the ulnar nerve, running behind the bony bump on the inner side of your elbow, where only skin and a little fat cover it. Bump it and the nerve gets pressed against the bone, fires a burst of signals, and your brain feels them where that nerve normally carries sensation — the little finger and part of the ring finger (Cleveland Clinic; Johns Hopkins Medicine). The zing usually fades fast; numbness or tingling that keeps coming back means see a doctor. Muscles, vessels and other nerves not shown; simplified, not to scale.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #funnybone #nerves #biology #science",
    tags: ["funny bone", "ulnar nerve", "why hitting your elbow hurts", "nerve biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-17, tur 3) — kuyruğun başında.
  {
    id: "bio-goosebumps",
    channel: "bio",
    episode: "bio-goosebumps",
    title: "Why Your Skin Gets Goosebumps",
    description:
      "Each body hair sits in a tilted follicle with a tiny muscle beside it, the arrector pili. Cold, or a strong emotion like a chill from music, activates your sympathetic \"fight or flight\" nerves. The muscle contracts, pulls the hair upright and puckers the skin around it into a small bump — a goosebump. In furry animals, raised fur traps an insulating layer of air or makes the animal look bigger; with our thin body hair, the reflex is mostly a leftover. Glands and blood vessels not shown; simplified cross-section, not to scale.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #goosebumps #skin #biology #science",
    tags: ["what causes goosebumps", "arrector pili muscle", "why we get chills", "skin biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-17, tur 2) — kuyruğun başında.
  {
    id: "bio-ears-pop-plane",
    channel: "bio",
    episode: "bio-ears-pop-plane",
    title: "Why Your Ears Pop on a Plane",
    description:
      "Behind your eardrum is a small air pocket, the middle ear, linked to the back of your throat by the Eustachian tube, which is normally closed. Airliner cabins are pressurized to the equivalent of at most 8,000 feet (FAA rule), where air pressure is about 75% of sea level. On the climb, cabin pressure drops, the air behind the eardrum pushes it outward, and it vents through the tube fairly easily — pop. On the way down, the higher outside pressure pushes the eardrum in and tends to keep the tube squeezed shut. Swallowing and yawning use small muscles that pull the tube open, air flows in and the pressure evens out (Mayo Clinic; Cleveland Clinic). Ear pain that lasts or hearing loss means see a doctor. Ossicles and inner ear not shown; simplified, not to scale.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #ears #airplane #biology #science",
    tags: ["why ears pop on a plane", "eustachian tube", "airplane ear pressure", "ear biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-17) — kuyruğun başında.
  {
    id: "bio-sunburn",
    channel: "bio",
    episode: "bio-sunburn",
    title: "What a Sunburn Actually Does to Your Skin",
    description:
      "A sunburn starts with ultraviolet light. UVB is absorbed by the DNA inside cells in the top layer of skin and can damage it. Badly damaged cells switch on a self-destruct program (apoptosis), and the inflammation that follows widens small blood vessels in the layer below, so the skin turns red — usually appearing within hours and peaking around 12–24 hours (Merck Manual). Days later the damaged outer layer is shed, which is the peeling. Repeated sunburns raise the risk of skin cancer (CDC). A severe sunburn with blisters, fever or chills means see a doctor. Simplified model, not to scale.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #sunburn #skin #biology #science",
    tags: ["what is a sunburn", "why sunburn peels", "uv skin damage", "skin biology", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-15) — kuyruğun başında.
  {
    id: "bio-bee-sting",
    channel: "bio",
    episode: "bio-bee-sting",
    title: "Why a Bee Sting Keeps Hurting After It Leaves",
    description:
      "A worker honeybee's stinger has backward-facing barbs. In skin they hook in, so the stinger tears away from the bee — and the venom sac and its muscles keep pumping venom on their own for a short time. Venom components such as melittin trigger pain and swelling. A 1996 study in The Lancet (Visscher, Vetter & Camazine) found that the longer the stinger stayed in, the more venom was delivered, and that how it was removed (scraping or pinching) made no difference — speed did. Trouble breathing or a swelling face or throat after a sting is an emergency: call 911. Stylised bee; simplified model, not to scale.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #beesting #biology #insects #science",
    tags: ["bee sting", "why bee stings hurt", "bee stinger barbs", "honeybee venom", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-14, tur 3) — kuyruğun başında.
  {
    id: "bio-blood-donation-refill",
    channel: "bio",
    episode: "bio-blood-donation-refill",
    title: "What Your Body Does After You Give Blood",
    description:
      "A whole-blood donation is about one pint, and an average adult has about ten pints of blood — so roughly a tenth. According to the American Red Cross, the body replaces the lost plasma (the watery part of blood) within about 24 hours, while red blood cells, made in the bone marrow, take about four to six weeks to be fully replaced. That's part of why the Red Cross asks whole-blood donors to wait at least 8 weeks (56 days) between donations. Eligibility rules vary; ask your blood center, and see a doctor if you have health questions. Simplified model, not to scale.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #blooddonation #biology #redbloodcells #science",
    tags: ["after donating blood", "how fast does blood regenerate", "plasma replacement", "red blood cells", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-14, tur 2) — kuyruğun başında.
  {
    id: "bio-ghost-pepper",
    channel: "bio",
    episode: "bio-ghost-pepper",
    title: "What a Ghost Pepper Does to Your Tongue",
    description:
      "A ghost pepper (bhut jolokia) measured over 1,000,000 Scoville heat units when Guinness listed it as the world's hottest chili in 2007. Its heat comes from capsaicin, which binds TRPV1 — the same receptor nerve endings use to detect painful heat (Caterina et al., Nature 1997). The tongue's temperature doesn't actually rise; the nerves just report burning, so the body responds as if it were hot: sweating, a flushed face, watering eyes. Capsaicin is oily, so water mostly spreads it around, while milk's fat and casein help carry it away. Simplified model, not to scale. If you feel unwell after very spicy food, see a doctor.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #ghostpepper #capsaicin #biology #science",
    tags: ["ghost pepper", "why spicy food burns", "capsaicin trpv1", "why milk helps spicy", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-14) — kuyruğun başında.
  {
    id: "bio-paper-cut",
    channel: "bio",
    episode: "bio-paper-cut",
    title: "Why a Tiny Paper Cut Hurts So Much",
    description:
      "Your fingertips have one of the highest densities of nerve endings in your body, many sitting just under the surface. A paper edge looks smooth but is uneven up close, so it tears the skin instead of slicing it cleanly. The cut is shallow — deep enough to hit those nerve endings, usually not deep enough to reach bigger blood vessels — so it barely bleeds, leaves the nerves exposed, and opens up again every time you bend your finger (Cleveland Clinic; Scientific American). Simplified model, not to scale.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #papercut #nerves #humanbody #biology",
    tags: ["paper cut", "why paper cuts hurt", "nerve endings", "fingertips", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-13, tur 3) — kuyruğun başında.
  {
    id: "bio-hiccups",
    channel: "bio",
    episode: "bio-hiccups",
    title: "Why Your Body Hiccups Over and Over",
    description:
      "A hiccup starts with a sudden, involuntary twitch of your diaphragm — the dome-shaped muscle under your lungs — which yanks air in. A split second later your vocal cords snap shut and stop the air: that's the \"hic\". It's a reflex involving the phrenic and vagus nerves; a stretched stomach, fizzy drinks or eating fast are common triggers (StatPearls; NHS). Most bouts stop on their own; hiccups that last more than two days should be checked by a doctor. Simplified, slowed-down model.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #hiccups #diaphragm #humanbody #biology",
    tags: ["hiccups", "why do we hiccup", "diaphragm spasm", "human body", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-13, tur 2) — kuyruğun başında.
  {
    id: "bio-foot-falls-asleep",
    channel: "bio",
    episode: "bio-foot-falls-asleep",
    title: "What Happens When Your Foot Falls Asleep?",
    description:
      "Sitting cross-legged presses on a nerve near the outside of your knee (the common peroneal nerve). The pressure disrupts its signals and squeezes the small blood vessels that feed it, so feeling from your foot fades — it goes numb. When you move, the recovering nerve fires in random bursts: that's pins and needles (NHS; Cleveland Clinic). It's usually harmless and fades quickly; if numbness keeps coming back without a clear cause, see a doctor. Simplified model, not to scale.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #pinsandneedles #numbness #nerves #biology",
    tags: ["foot falls asleep", "pins and needles", "paresthesia", "peroneal nerve", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-13) — kuyruğun başında.
  {
    id: "bio-brain-freeze",
    channel: "bio",
    episode: "bio-brain-freeze",
    title: "What Actually Causes Brain Freeze?",
    description:
      "Ice cream hits the roof of your mouth. Blood vessels there tighten from the cold, then quickly widen to rewarm the area. That sudden change in blood flow sets off the trigeminal nerve, and your brain reads it as pain in your forehead (blood-flow study: Serrador et al., 2012). Your brain doesn't actually freeze, and it usually passes in seconds. Pressing your tongue to the roof of your mouth helps warm it.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #brainfreeze #icecream #humanbody #biology",
    tags: ["brain freeze", "ice cream headache", "trigeminal nerve", "human body", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-standing-up-too-fast",
    channel: "bio",
    episode: "bio-standing-up-too-fast",
    title: "Why You Get Dizzy When You Stand Up Fast",
    description:
      "When you stand, gravity pulls roughly half a liter of blood into your legs. Less blood returns to your heart, so pressure to your brain dips for a moment — that's the head rush. Pressure sensors (baroreceptors) in your neck notice within seconds; your heart speeds up and blood vessels tighten to push blood back up. If it happens often or you faint, see a doctor.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #dizzy #headrush #bloodpressure #biology",
    tags: ["standing up dizzy", "head rush", "orthostatic hypotension", "blood pressure", "shorts"],
    categoryId: "28",
  },
  // Stok (2026-12-12, acil) — kuyruğun başında.
  {
    id: "bio-cracking-knuckles",
    channel: "bio",
    episode: "bio-cracking-knuckles",
    title: "What Actually Pops When You Crack Knuckles?",
    description:
      "Your finger joints sit in a capsule of slippery synovial fluid. Pull the bones apart and the pressure drops until a gas bubble suddenly forms — MRI scans show the pop happens right then. That's why you usually wait about 20 minutes to crack it again. Arthritis? One doctor cracked one hand for 60 years; neither hand got it, and studies haven't found a clear link.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #knucklecracking #joints #humanbody #biology",
    tags: ["cracking knuckles", "knuckle pop", "synovial fluid", "arthritis myth", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-holding-in-sneeze",
    channel: "bio",
    episode: "bio-holding-in-sneeze",
    title: "What Happens If You Hold In a Sneeze?",
    description:
      "A sneeze squeezes your chest to blast air out through your nose and mouth. Pinch your nose and close your mouth and that pressure gets trapped in your airways. It's rare, but doctors have reported a torn throat (BMJ Case Reports, 2018) and ear damage from it. Let it out — into a tissue or your elbow.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #sneeze #humanbody #health #biology",
    tags: ["holding in a sneeze", "sneeze", "airway pressure", "human body", "shorts"],
    categoryId: "28",
  },
  // "What Happens If…" Batch 3 (2026-12-10) — stok takviyesi: kuyruğun başında, önce bunlar yayınlanır.
  {
    id: "bio-swallowed-gum",
    channel: "bio",
    episode: "bio-swallowed-gum",
    title: "What Happens If You Swallow Your Gum?",
    description:
      "Does swallowed gum really stay inside you for 7 years? No. Your stomach can't digest gum base — acid and enzymes slide right off — but it doesn't need to. Waves of gut muscle (peristalsis) push it along, and it normally leaves your body within a few days. Swallowing a lot at once, especially for kids, is a different story.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #digestion #myths #humanbody #biology",
    tags: ["swallowed gum", "7 year gum myth", "digestion", "human body", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-rusty-nail-tetanus",
    channel: "bio",
    episode: "bio-rusty-nail-tetanus",
    title: "Rusty Nail: The Danger Isn't the Rust",
    description:
      "Stepping on a rusty nail is risky — but not because of rust. Tetanus bacteria (Clostridium tetani) spores live in soil and dirt. A deep puncture wound has little oxygen, which is where the spores wake up and release a toxin that blocks the signals telling muscles to relax (lockjaw). Vaccines prevent it; adults get boosters every 10 years, and a deep or dirty wound is a reason to call a doctor.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #tetanus #rustynail #humanbody #biology",
    tags: ["rusty nail", "tetanus", "lockjaw", "puncture wound", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-too-much-water",
    channel: "bio",
    episode: "bio-too-much-water",
    title: "What If You Drink Too Much Water Too Fast?",
    description:
      "Healthy kidneys can clear roughly 0.8–1 liter of water per hour. Drink far faster than that and the sodium in your blood gets diluted below the normal 135–145 mmol/L range — hyponatremia. Water moves into cells and they swell, and inside the skull the brain has no room to swell. Rare, but it has happened at endurance events and water-drinking contests.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #hyponatremia #hydration #humanbody #biology",
    tags: ["too much water", "hyponatremia", "water intoxication", "kidneys", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-stomach-acid-shield",
    channel: "bio",
    episode: "bio-stomach-acid-shield",
    title: "pH 1.5 Acid Lives in Your Stomach. Why Doesn't It Digest You? #shorts",
    description:
      "Stomach acid can reach pH 1.5 — strong enough to break down tough proteins and kill most bacteria. The lining survives behind mucus loaded with bicarbonate, and its surface cells are renewed every few days. When that barrier breaks down, acid reaches the wall: that is how many ulcers begin.\n\n(Educational anatomy visualization — not medical advice.)\n\n#shorts #stomach #digestion #humanbody",
    tags: ["stomach acid", "digestion", "human body", "bio mechanics", "shorts"],
    categoryId: "27",
  },
  {
    id: "bio-blink-half-hour",
    channel: "bio",
    episode: "bio-blink-half-hour",
    title: "Your Eyes Are Shut 30 Minutes a Day. Your Brain Hides It #shorts",
    description:
      "About 15 blinks a minute, each around a tenth of a second: over 14,000 blinks in a waking day, roughly half an hour with your eyes shut. Your brain turns down vision during every blink (blink suppression), so the world never seems to go dark. Screens cut your blink rate — one reason eyes feel dry.\n\n(Educational anatomy visualization — not medical advice.)\n\n#shorts #eyes #brain #humanbody",
    tags: ["blinking", "eyes", "brain", "bio mechanics", "shorts"],
    categoryId: "27",
  },
  {
    id: "bio-heart-100k-beats",
    channel: "bio",
    episode: "bio-heart-100k-beats",
    title: "How Your Heart Pumps 100,000 Times a Day Without Resting #shorts",
    description:
      "Four muscular chambers, four one-way valves, and a built-in electrical pacemaker pump over 7,200 liters of blood through your body every single day without ever pausing.\n\n#shorts #humanbody #anatomy #science",
    tags: ["human heart", "how the heart works", "anatomy animation", "bio mechanics", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-caffeine-brain",
    channel: "bio",
    episode: "bio-caffeine-brain",
    title: "How Caffeine Actually Tricks Your Brain (And Why You Crash) #shorts",
    description:
      "Caffeine doesn't create new energy — it impersonates adenosine and plugs your brain's sleepiness receptors while tiredness quietly piles up behind the dam.\n\n#shorts #caffeine #neuroscience #humanbody",
    tags: ["how caffeine works", "adenosine", "brain science", "biology", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-immune-virus-hunt",
    channel: "bio",
    episode: "bio-immune-virus-hunt",
    title: "How Your Immune System Hunts Down a Virus in Real Time #shorts",
    description:
      "From frontline macrophages engulfing spike proteins to helper T-cells unleashing millions of custom Y-shaped antibodies — watch your microscopic defense army in action.\n\n#shorts #immunesystem #biology #science",
    tags: ["immune system", "antibodies", "virus", "medical animation", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-sleep-brain-wash",
    channel: "bio",
    episode: "bio-sleep-brain-wash",
    title: "What Actually Happens Inside Your Brain When You Sleep #shorts",
    description:
      "During deep sleep, your brain cells shrink by up to 60%, opening microscopic channels so cerebrospinal fluid can flush out toxic beta-amyloid waste — your brain's built-in dishwasher.\n\n#shorts #sleep #brain #neuroscience",
    tags: ["glymphatic system", "why we sleep", "brain science", "human body", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-sugar-60-minutes",
    channel: "bio",
    episode: "bio-sugar-60-minutes",
    title: "What One Can of Soda Does to Your Body in 60 Minutes #shorts",
    description:
      "Watch 10 teaspoons (39g) of liquid sugar hit your bloodstream in real time: rapid glucose spike, pancreas insulin surge, liver fat conversion, and the minute-55 energy crash.\n\n#shorts #sugar #healthscience #humanbody",
    tags: ["sugar in the body", "insulin spike", "soda effects", "biology animation", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-lungs-11000-liters",
    channel: "bio",
    episode: "bio-lungs-11000-liters",
    title: "Inside Your Lungs: How 480 Million Air Sacs Power Every Breath #shorts",
    description:
      "Every breath sends air down your bronchial tree into 480 million microscopic alveoli where oxygen crosses a 0.5-micron wall straight into red blood cells — 11,000 liters every single day.\n\n#shorts #lungs #anatomy #biology",
    tags: ["how lungs work", "alveoli", "respiratory system", "human anatomy", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-muscle-growth-tears",
    channel: "bio",
    episode: "bio-muscle-growth-tears",
    title: "How Lifting Weights Actually Rebuilds Bigger Muscles #shorts",
    description:
      "Muscles don't grow in the gym — heavy tension creates microscopic Z-disc tears that summon satellite stem cells during sleep and protein synthesis to fuse and thicken each fiber.\n\n#shorts #musclegrowth #hypertrophy #humanbody",
    tags: ["how muscles grow", "hypertrophy", "satellite cells", "biology", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-adrenaline-0-to-100",
    channel: "bio",
    episode: "bio-adrenaline-0-to-100",
    title: "What Happens Inside Your Body 0.2 Seconds After Fear Hits #shorts",
    description:
      "In 200 milliseconds, your amygdala fires down your spine to flood your bloodstream with adrenaline — dilating pupils, spiking heart rate to 150 BPM, and shunting blood straight to your muscles.\n\n#shorts #adrenaline #fightorflight #neuroscience",
    tags: ["adrenaline rush", "fight or flight", "amygdala", "human body", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-gut-brain-highway",
    channel: "bio",
    episode: "bio-gut-brain-highway",
    title: "Why Your Gut Is Literally Called Your Second Brain #shorts",
    description:
      "Over 500 million enteric neurons line your digestive tract, manufacturing 90% of your body's serotonin and sending 80% of all vagus nerve signals upward straight to your brain.\n\n#shorts #gutbrain #microbiome #neuroscience",
    tags: ["gut brain axis", "vagus nerve", "serotonin", "second brain", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-sitting-psoas-back",
    channel: "bio",
    episode: "bio-sitting-psoas-back",
    title: "Why Sitting All Day Destroys Your Lower Back (The Psoas Pull) #shorts",
    description:
      "Locked at 90 degrees all day, your Psoas Major hip flexor shortens by 25% — then yanks your lumbar spine forward the moment you stand, spiking L4–L5 disc pressure from 100 kg to 185 kg.\n\n#shorts #posture #backpain #biomechanics",
    tags: ["psoas muscle", "lower back pain", "sitting posture", "biomechanics", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-cold-plunge-shock",
    channel: "bio",
    episode: "bio-cold-plunge-shock",
    title: "What 60 Seconds of Freezing Water Does to Your Brain #shorts",
    description:
      "The instant 4°C water hits your skin, blood vessels clamp shut, norepinephrine spikes 500%, and dopamine climbs 250% for up to 3 hours without a stimulant crash.\n\n#shorts #coldplunge #dopamine #neuroscience",
    tags: ["cold plunge", "dopamine", "norepinephrine", "brain science", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-dehydration-2-percent",
    channel: "bio",
    episode: "bio-dehydration-2-percent",
    title: "Why Losing Just 2% Water Shrinks Your Brain Power by 20% #shorts",
    description:
      "By the time you feel thirsty, mild 2% dehydration already shrinks brain volume, thickens blood, spikes cortisol, and cuts working memory by 20% — until 500 ml restores it in 20 minutes.\n\n#shorts #hydration #brainfog #biology",
    tags: ["dehydration", "brain fog", "water", "human body", "shorts"],
    categoryId: "28",
  },
  // "What Happens If…" serisi (2026-12-05 ana plan, Batch 1 pilotları) — kuyruğun başında
  {
    id: "wealth-penny-doubled-30-days",
    channel: "wealth",
    episode: "wealth-penny-doubled-30-days",
    title: "Doubling 1 Cent Every Day for 30 Days",
    description:
      "Double one penny every day: day 10 is $5.12, day 20 is $5,242.88, day 28 is $1.34 million — and day 30 is $5,368,709.12. Half of the total arrives on the very last day. That's how compounding works: the ending is everything.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #compounding #money #math #personalfinance",
    tags: ["penny doubled", "compound interest", "exponential growth", "money math", "shorts"],
    categoryId: "27",
  },
  {
    id: "bio-3-days-no-water-kidneys",
    channel: "bio",
    episode: "bio-3-days-no-water-kidneys",
    title: "3 Days Without Water: Your Kidneys",
    description:
      "What happens to your kidneys with zero water? Day 1: a hormone (ADH) tells them to hold every drop — urine gets small and dark. Day 2: blood volume falls, less blood reaches the kidneys and filtering slows. Day 3: waste like urea builds up in the blood and the kidneys themselves can be injured. Timing varies with heat and activity.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #kidneys #dehydration #humanbody #biology",
    tags: ["no water for 3 days", "kidneys", "dehydration", "human body", "shorts"],
    categoryId: "28",
  },
  // "What Happens If…" serisi (2026-12-05 ana plan, Batch 2 — Wealth & Bio stok takviyesi)
  {
    id: "wealth-coffee-money-1-vs-30-yrs",
    channel: "wealth",
    episode: "wealth-coffee-money-1-vs-30-yrs",
    title: "Saving Your Coffee Money: 1 vs 30 Yrs",
    description:
      "Invest $5 a day ($150/month) at an 8% historic market average: Year 1 is $1,867, Year 10 is $27,442, Year 20 is $88,353 — and Year 30 explodes to $223,554. Over $169,000 of that total is pure compound growth.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #compounding #investing #money #personalfinance",
    tags: ["coffee money invested", "compound interest", "investing math", "personal finance", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-100-after-20-yrs-inflation",
    channel: "wealth",
    episode: "wealth-100-after-20-yrs-inflation",
    title: "$100 After 20 Years of 3% Inflation",
    description:
      "A $100 bill still says $100 twenty years later — but at 3% annual inflation, its real purchasing power shrinks to $86 in Year 5, $74 in Year 10, $64 in Year 15, and just $55.37 in Year 20. Nearly half vanishes silently.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #inflation #money #economics #personalfinance",
    tags: ["inflation math", "purchasing power", "100 dollars inflation", "wealth mechanics", "shorts"],
    categoryId: "27",
  },
  {
    id: "bio-3-days-no-water-brain",
    channel: "bio",
    episode: "bio-3-days-no-water-brain",
    title: "3 Days Without Water: Your Brain",
    description:
      "Your brain is ~75% water. Day 1 without water: fluid dips and neurons work harder to focus. Day 2: tissue contracts slightly from fluid shifts, tugging pain-sensitive membranes and triggering deep headaches. Day 3: low blood flow impairs reaction time and raises confusion and fainting risk.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #brain #dehydration #humanbody #neuroscience",
    tags: ["dehydration brain", "no water for 3 days", "brain science", "human body", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-72-hours-zero-sleep",
    channel: "bio",
    episode: "bio-72-hours-zero-sleep",
    title: "72 Hours of ZERO Sleep in 3D",
    description:
      "What happens to your brain after 72 hours of zero sleep? Hour 24: adenosine floods receptors and reaction time drops to legally intoxicated levels. Hour 48: prefrontal cortex dims while stress hormones surge. Hour 72: involuntary micro-sleeps shut down brain regions while your eyes stay open.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #sleep #brain #neuroscience #humanbody",
    tags: ["72 hours no sleep", "sleep deprivation", "micro sleep", "brain science", "shorts"],
    categoryId: "28",
  },
  // "What Happens If…" serisi (2026-12-05 ana plan, Batch 3 — Wealth & Bio stok takviyesi)
  {
    id: "wealth-8-subscriptions-10-years",
    channel: "wealth",
    episode: "wealth-8-subscriptions-10-years",
    title: "8 Small Subscriptions Over 10 Years",
    description:
      "Eight $8/month subscriptions equal $64/month — $7,680 silently drained over 10 years. Invested at an 8% historic market average instead, that same $64/month grows to $11,708.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #subscriptions #money #compounding #personalfinance",
    tags: ["subscription cost", "money leak", "compound interest", "personal finance", "shorts"],
    categoryId: "27",
  },
  {
    id: "wealth-1-dollar-day-birth-to-18",
    channel: "wealth",
    episode: "wealth-1-dollar-day-birth-to-18",
    title: "Saving $1 a Day From Birth to 18",
    description:
      "Invest $1 a day ($30/month) at an 8% historic market average from birth to 18: you contribute $6,480 and the account grows to $14,402 by age 18. Left untouched until age 65, it snowballs past $611,000.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #investing #compounding #money #personalfinance",
    tags: ["1 dollar a day", "kids investing", "compound interest", "wealth mechanics", "shorts"],
    categoryId: "27",
  },
  {
    id: "bio-14-days-zero-sugar",
    channel: "bio",
    episode: "bio-14-days-zero-sugar",
    title: "14 Days With ZERO Sugar",
    description:
      "What happens inside your body after 14 days with zero added sugar? Days 1–3: dopamine cravings peak. Day 7: insulin spikes calm down and energy steadies. Day 14: your liver begins flushing excess stored fat.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #zerosugar #liver #metabolism #humanbody",
    tags: ["14 days no sugar", "zero sugar", "liver fat", "insulin reset", "shorts"],
    categoryId: "28",
  },
  {
    id: "bio-holding-breath-limit",
    channel: "bio",
    episode: "bio-holding-breath-limit",
    title: "Holding Your Breath to the Limit",
    description:
      "What happens if you hold your breath as long as you can? Rising CO2 — not low oxygen — triggers brainstem panic spasms around 90 seconds, and at the limit your brain triggers an involuntary faint so your brainstem automatically resumes breathing.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #lungs #breathing #humanbody #biology",
    tags: ["holding breath", "co2 alarm", "lungs", "human body", "shorts"],
    categoryId: "28",
  },
  {
    id: "wealth-401k-free-match",
    channel: "wealth",
    episode: "wealth-401k-free-match",
    title: "Skipping Your 401(k) Match Can Cost You $170,000 #shorts",
    description:
      "A $60,000 salary, 6% contribution and a 50% employer match adds $1,800 a year. At an assumed 7% for 30 years, that match alone grows to about $170,000 on top of your own ~$340,000.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #401k #investing #personalfinance",
    tags: ["401k", "employer match", "compound interest", "personal finance", "shorts"],
    categoryId: "27",
  },
  {
    id: "bio-kidneys-180-liters",
    channel: "bio",
    episode: "bio-kidneys-180-liters",
    title: "Your Kidneys Filter 180 Liters a Day — and Keep 99% #shorts",
    description:
      "About 125 mL of plasma passes through your kidneys' filters every minute — roughly 180 liters a day. Only about 1.5 liters leaves as urine; the rest is reabsorbed.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #kidneys #humanbody #biology",
    tags: ["kidneys", "filtration", "human body", "biology", "shorts"],
    categoryId: "28",
  },
  {
    id: "wealth-car-payment-600k",
    channel: "wealth",
    episode: "wealth-car-payment-600k",
    title: "Your $500 Car Payment Could Have Been $610,000 #shorts",
    description:
      "$500 a month invested at an assumed 7% instead of a car payment: about $36K in 5 years, $87K in 10, $260K in 20 and roughly $610K in 30 — from only $180K paid in.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #carpayment #compoundinterest #personalfinance",
    tags: ["car payment", "opportunity cost", "compound interest", "personal finance", "shorts"],
    categoryId: "27",
  },
  {
    id: "bio-brain-20-percent-energy",
    channel: "bio",
    episode: "bio-brain-20-percent-energy",
    title: "Why Your Brain Is 2% of You but Burns 20% of Your Energy #shorts",
    description:
      "An adult brain is only about 2% of body weight, yet at rest it uses roughly 20% of the body's energy — about 20 watts — mostly to keep billions of neurons ready to fire.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #brain #neuroscience #humanbody",
    tags: ["brain", "metabolism", "neuroscience", "human body", "shorts"],
    categoryId: "28",
  },
  {
    id: "wealth-savings-rate-gap",
    channel: "wealth",
    episode: "wealth-savings-rate-gap",
    title: "Same $10,000, Two Banks: 0.5% vs 4.5% After 10 Years #shorts",
    description:
      "$10,000 at 0.5% grows to about $10,511 in 10 years. At 4.5% it grows to about $15,530 — a $5,000 gap for doing nothing different. Rates change over time, so check what your account pays today.\n\n(Educational math visualization only — not financial advice.)\n\n#shorts #savings #highyieldsavings #personalfinance",
    tags: ["high yield savings", "interest rate", "savings account", "personal finance", "shorts"],
    categoryId: "27",
  },
  {
    id: "bio-skeleton-renews-10-years",
    channel: "bio",
    episode: "bio-skeleton-renews-10-years",
    title: "Your Skeleton Rebuilds Itself About Every 10 Years #shorts",
    description:
      "Osteoclasts dissolve tiny pockets of old bone and osteoblasts refill them with new bone. In adults roughly 10% of the skeleton is remodeled each year — about a full skeleton's worth per decade.\n\n(Educational biology visualization only — not medical advice.)\n\n#shorts #bones #humanbody #biology",
    tags: ["bone remodeling", "skeleton", "osteoblast", "human body", "shorts"],
    categoryId: "28",
  },
];

export function pickNextExpansionJob(
  channel: ExpansionChannelId,
  publishedIds: Set<string>,
  isEligible?: (job: ExpansionJob) => boolean,
): ExpansionJob | null {
  return (
    EXPANSION_JOBS.find(
      (j) => j.channel === channel && !publishedIds.has(j.id) && (!isEligible || isEligible(j)),
    ) ?? null
  );
}
