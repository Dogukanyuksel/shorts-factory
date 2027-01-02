export type ChannelId = "physics" | "explainer";

export type PhysicsNiche =
  | "physics-ring"
  | "duel-balls"
  | "sorting-race"
  | "marble-drop"
  | "pendulum-wave"
  | "ball-grow"
  | "double-pendulum"
  | "gravity-orbit"
  | "maze-race"
  | "domino-chain"
  | "wave-interference"
  | "fourier-draw"
  | "pi-collisions"
  | "brachistochrone"
  | "langtons-ant"
  | "metronome-sync"
  | "monty-hall"
  | "gravity-compare"
  | "giant-vs-swarm"
  | "spin-illusion"
  | "doubling-ladder"
  | "crusher-split"
  | "black-hole-eat"
  | "gravity-funnel"
  | "spiral-escape"
  | "pendulum-chaos-100"
  | "chladni-sand"
  | "gear-gauntlet-1000"
  | "gyroscope-3d"
  | "galileo-vacuum-drop"
  | "ames-window-illusion"
  | "necker-cube-illusion"
  | "penny-drop-tower"
  | "falling-elevator-jump"
  | "earth-stops-spinning"
  | "cannon-fire-vs-drop"
  | "gravity-tunnel-earth"
  | "crash-equals-fall"
  | "braking-distance-squared"
  | "bucket-loop-water"
  | "moon-jump-height"
  | "pendulum-mass-period"
  | "skater-spin-arms"
  | "newtons-cradle-one-ball"
  | "wine-glass-resonance"
  | "disc-vs-ring-ramp"
  | "train-ball-toss"
  | "spring-stretch-energy"
  | "seesaw-torque"
  | "anchor-pool-level"
  | "throw-angle-45"
  | "skydiver-terminal"
  | "thunder-delay"
  | "crumple-zone"
  | "siren-doppler"
  | "tablecloth-yank"
  | "orbit-falling"
  | "magnus-curve"
  | "ladder-slip"
  | "curve-grip"
  | "tightrope-pole"
  | "ship-float"
  | "straw-pressure"
  | "door-torque"
  | "ice-floats"
  | "hammer-impact"
  | "cloud-vs-raindrop"
  | "skier-tuck"
  | "bent-straw"
  | "rubber-vs-clay"
  | "rubber-band-snap"
  | "magnifier-leaf"
  | "balloon-static"
  | "bike-self-stable"
  | "swing-pump"
  | "bus-brake-inertia"
  | "mountain-boiling-point"
  | "whip-crack-sonic-boom"
  | "kettle-whistle-vortex"
  | "static-vs-rolling-car"
  | "spinning-egg-raw-vs-boiled"
  | "paper-fold-moon";

export type PhysicsJob = {
  id: string;
  channel: "physics";
  niche: PhysicsNiche;
  seed: number;
  seconds: number;
  hook: string;
  narration: string;
  /** true → robotik sesli anlatım EKLENMEZ (yalnızca SFX). Referans viral formatlar (illüzyon, katlama) sessiz çalışır. */
  silent?: boolean;
  title: string;
  description: string;
  tags: string[];
  categoryId: string;
};

/**
 * Kanal sahibinin / izleyici oylamasının SABİTLEDİĞİ sıradaki işler (en yüksek öncelik).
 * - Huni, oylama, director boost ve normal sıradan ÖNCE seçilir; yayınlanınca listeden otomatik düşer.
 * - Söz verilmiş iş olduğu için 3D kapısından muaftır; policy kapısı (YPP) yine uygulanır.
 * - Her giriş özgün başlık + hook + anlatım + yeni seed taşımalıdır (klon değil).
 */
export const PINNED_JOBS: (PhysicsJob | ExplainerJob)[] = [
  {
    // 1 Aralık anketinde (JtewDMFfp24) B şıkkı "1 Giant vs 100 Balls" — kanal sahibi kararıyla sıradaki Kinetic Lab videosu.
    id: "giant-vs-swarm-seed203",
    channel: "physics",
    niche: "giant-vs-swarm",
    seed: 203,
    seconds: 30,
    hook: "YOU VOTED: 1 GIANT VS 100 BALLS",
    narration:
      "You asked for the rematch. One heavy giant against a hundred tiny balls, brand new starting positions. The giant carries forty-five times more mass, but every hit hands a little momentum to the swarm. Keep your eye on the fastest tiny ball. Does the giant ever stop, or does the swarm finally win?",
    title: "100 Tiny Balls Gang Up on 1 Giant — Who Wins? #shorts",
    description:
      "You voted for it: the giant vs swarm rematch with brand-new starting positions. A 45x heavier sphere shares its momentum with 100 light particles through elastic collisions — watch where the energy ends up.\n\nComment A or B under this video to pick what Kinetic Lab simulates next!\n\n#shorts #physics #simulation #momentum #science",
    tags: ["physics simulation", "momentum transfer", "elastic collision", "giant vs swarm", "shorts"],
    categoryId: "28",
  },
  {
    // "What Happens If…" serisi (2026-12-05 ana plan, Batch 1 pilot) — Clear Mechanics #1
    id: "explainer-engine-zero-oil",
    channel: "explainer",
    episode: "engine-zero-oil",
    title: "Inside an Engine With ZERO Oil",
    description:
      "What happens inside a car engine when it runs out of oil? A pressurized oil film thinner than a human hair normally keeps the crank bearings from touching. Without it: metal-on-metal friction, heat, swelling parts, rod knock — and a connecting rod that can snap as the engine seizes. That's why the red oil-pressure light means stop now.\n\nSimplified educational model.\n\n#shorts #engine #cars #mechanic #engineering",
    tags: ["engine without oil", "oil pressure light", "rod knock", "car engine", "shorts"],
    categoryId: "27",
  },  {
    // "What Happens If…" serisi (2026-12-05 ana plan, Batch 1 pilot) — Kinetic Lab #1
    id: "penny-drop-tower-seed301",
    channel: "physics",
    niche: "penny-drop-tower",
    seed: 301,
    seconds: 33,
    hook: "CAN A FALLING PENNY KILL?",
    narration:
      "Could a penny dropped from the top of the Empire State Building actually kill you? The drop is about three hundred eighty meters. With no air at all, it would hit the sidewalk at almost two hundred miles per hour. But air changes everything. A penny is flat and light, so it flips and tumbles like a leaf. After only about fifty feet, it stops speeding up, at roughly twenty-five miles per hour. So the answer: it stings, but it won't kill you. Comment COIN if you believed the myth.",
    title: "Could a Penny From a Skyscraper Kill You?",
    description:
      "Drop a penny from the top of the Empire State Building (~381 m). Without air it would land at nearly 200 mph — but a real penny is flat and light, so it tumbles and hits terminal velocity after about 50 ft, at roughly 25 mph (estimate by physicist Louis Bloomfield, University of Virginia). It stings; it won't kill you. Fall time is compressed in this simplified 3D model.\n\n#shorts #physics #mythbusting #terminalvelocity #science",
    tags: ["penny drop", "terminal velocity", "empire state building", "physics myth", "shorts"],
    categoryId: "28",
  },
  {
    // "What Happens If…" Batch 3 (2026-12-10) — Kinetic Lab 3D stok takviyesi
    id: "falling-elevator-jump-seed311",
    channel: "physics",
    niche: "falling-elevator-jump",
    seed: 311,
    seconds: 33,
    hook: "JUMP TO SURVIVE?",
    narration:
      "What happens if your falling elevator is about to hit, and you jump at the last second? Say it drops ten stories, about thirty meters. The car hits at around fifty-four miles per hour. Now you jump. Even a great jump only pushes you up at about seven miles per hour. So you still hit at roughly forty-eight miles per hour. Jumping barely helps. And timing it perfectly is basically impossible. Good news: real elevators have safety brakes that grab the rails. Comment JUMP if you would still try.",
    title: "Jump in a Falling Elevator — Does It Help?",
    description:
      "A 10-story (~30 m) elevator free fall hits at about 54 mph. A great standing jump only gives you ~7 mph upward, so you still meet the floor at roughly 48 mph — and hitting that timing in the dark is basically impossible. Real elevators carry overspeed governors and safety brakes that wedge onto the guide rails. Fall time compressed in this simplified 3D model.\n\n#shorts #physics #elevator #freefall #science",
    tags: ["falling elevator", "jump in falling elevator", "free fall", "physics myth", "shorts"],
    categoryId: "28",
  },
  {
    // "What Happens If…" Batch 3 (2026-12-10) — Kinetic Lab 3D stok takviyesi
    id: "earth-stops-spinning-seed312",
    channel: "physics",
    niche: "earth-stops-spinning",
    seed: 312,
    seconds: 33,
    hook: "EARTH STOPS. YOU DON'T.",
    narration:
      "What happens if Earth suddenly stops spinning, but you don't? At the equator, the ground is carrying you east at about one thousand miles per hour. Stop the planet, and everything that isn't bolted down keeps going at that speed. People, cars, oceans, even the air itself, all sliding east faster than a jet. And one day would last a whole year: six months of daylight, then six months of night. Relax. Earth's spin is slowing by only about two milliseconds per century. Comment SPIN if this got you.",
    title: "What If Earth Suddenly Stopped Spinning?",
    description:
      "At the equator the ground carries you east at about 1,000 mph (40,075 km ÷ 24 h). If the planet stopped and you didn't, inertia would keep you — and the oceans and the air — moving east at that speed. Without rotation, one day would last a whole year. The real Earth's spin is slowing by only about 2 milliseconds per century. Hypothetical, simplified 3D model.\n\n#shorts #physics #earth #inertia #science",
    tags: ["earth stops spinning", "inertia", "earth rotation", "what if", "shorts"],
    categoryId: "28",
  },
  {
    // "What Happens If…" Batch 3 (2026-12-10) — Kinetic Lab 3D stok takviyesi
    id: "cannon-fire-vs-drop-seed313",
    channel: "physics",
    niche: "cannon-fire-vs-drop",
    seed: 313,
    seconds: 33,
    hook: "FIRED VS DROPPED",
    narration:
      "What happens if you fire a cannonball and drop another one at the exact same moment? One leaves the barrel at about four hundred meters per second. The other just falls from your hand. So which one hits the ground first? Gravity pulls both down the same way. Sideways speed does not change how fast you fall. From one meter up, both land after about zero point four five seconds, if you ignore air and Earth's curve. The fired one just lands one hundred eighty meters away. Comment SAME if you guessed it.",
    title: "Fired vs Dropped Cannonball: Which Lands First?",
    description:
      "Fire one cannonball at ~400 m/s and drop another from the same 1 m height at the same instant. Ignoring air and Earth's curvature, both land together after about 0.45 s — sideways speed doesn't change how fast gravity pulls you down. The fired one just lands ~180 m away. Slow motion; range not to scale in this simplified 3D model.\n\n#shorts #physics #projectilemotion #gravity #science",
    tags: ["fired vs dropped", "projectile motion", "gravity", "physics puzzle", "shorts"],
    categoryId: "28",
  },
  {
    // Stok (2026-12-13) — Kinetic Lab 3D; anlatım beats.mts ile ölçüldü (26.8 s)
    id: "gravity-tunnel-earth-seed314",
    channel: "physics",
    niche: "gravity-tunnel-earth",
    seed: 314,
    seconds: 29,
    hook: "TUNNEL THROUGH EARTH?",
    narration:
      "What happens if you dig a tunnel straight through the Earth and jump in? You fall faster and faster as gravity pulls you toward the center. But the deeper you go, the less Earth is below you, so the pull gets weaker. At the center you are weightless, flying at about eight kilometers per second. You coast up the other side and arrive in about forty-two minutes, ignoring air and heat. Then you fall back again, forever. Comment TUNNEL if you would jump.",
    title: "Jump Into a Tunnel Through the Earth?",
    description:
      "Dig a straight tunnel through the Earth and jump in. You speed up as you fall, but the deeper you go the less Earth is below you, so gravity weakens — down to zero at the center, where you'd be moving about 7.9 km/s. You coast up the other side and arrive in about 42 minutes in a uniform-density model with no air. With Earth's real dense core it's closer to 38 minutes (Klotz, 2015). Then you fall back again. Simplified 3D model, not to scale.\n\n#shorts #physics #gravity #earth #science",
    tags: ["tunnel through the earth", "gravity train", "simple harmonic motion", "what if", "shorts"],
    categoryId: "28",
  },
  {
    id: "balloon-static-seed350",
    channel: "physics",
    niche: "balloon-static",
    seed: 350,
    seconds: 28,
    hook: "WHY DOES IT STICK?",
    narration:
      "Rub a balloon on your hair and it sticks to the wall. How? Rubbing moves tiny electrons from your hair onto the balloon. Now the balloon carries extra negative charge. Near the wall, it nudges the charges in the wall, pushing the negatives slightly away. That leaves the wall surface a little positive, and opposite charges attract. A tiny shift in charge holds the whole balloon up. Comment STATIC.",
    title: "Why a Rubbed Balloon Sticks to the Wall",
    description:
      "Rub a balloon on your hair and it sticks to a wall. Rubbing moves electrons from your hair onto the rubber, so the balloon ends up with extra negative charge (and your hair slightly positive). The wall is neutral, but near the balloon the electrons in its molecules get nudged slightly away, leaving the surface closest to the balloon a little positive. That nearby positive charge pulls harder than the farther negative charge pushes, so the balloon is pressed to the wall, and friction holds its weight. Charges drawn huge and few; not to scale.\n\n#shorts #physics #staticelectricity #science #electricity",
    tags: ["why does a balloon stick to the wall", "static electricity", "balloon static experiment", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    // Stok (2026-12-25, tur 2) — Kinetic Lab 3D; anlatım beats.mts ile ölçüldü (28.3 s)
    id: "bike-self-stable-seed351",
    channel: "physics",
    niche: "bike-self-stable",
    seed: 351,
    seconds: 30,
    hook: "NO RIDER. NO FALL?",
    narration:
      "Push a bike with no rider and it can stay upright by itself. How? Say it starts tipping to the right. On its own, the front wheel turns right too, into the fall. That steers the wheels back under the bike, like balancing a broom on your palm, and it stands up again. Spinning wheels often get the credit. But in 2011, researchers canceled that effect, and their bike still balanced itself. Go too slow and the correction comes too weak, so it falls. Comment BIKE.",
    title: "Why a Bike Stays Up With Nobody on It",
    description:
      "Push a bike with no rider and it can keep itself upright. When it tips to the right, the front wheel steers right too, into the fall, and that brings the tires back under the weight. Wheel spin helps an ordinary bike, but it isn't strictly required: in 2011, researchers (Kooijman et al., Science) built a test bike with counter-spinning wheels that cancel the gyroscopic effect, and it still balanced itself above roughly 5 mph. Too slow, and the correction is too weak, so it falls. The full recipe is still being studied. Simplified model; angles exaggerated.\n\n#shorts #physics #bicycle #science #balance",
    tags: ["why does a bike stay up", "riderless bike", "bicycle physics", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    // Breakout #1 (2027-01-02) — YPP vitrin Short'u (27 folds > Everest, 30 > space, 42 = 439,804 km > Moon)
    id: "paper-fold-moon-seed359",
    channel: "physics",
    niche: "paper-fold-moon",
    seed: 359,
    seconds: 32,
    hook: "42 FOLDS → THE MOON?",
    narration:
      "Fold a single sheet of paper forty-two times and it reaches the Moon. Impossible? One sheet is just zero point one millimeters thick. Every fold doubles the stack. Ten folds is a thick book. Twenty-seven folds is taller than Mount Everest. Thirty folds punches past the edge of space, over one hundred kilometers up. At fold forty-two, the stack hits four hundred forty thousand kilometers — past the Moon. That is why exponential growth breaks human intuition. Comment MOON.",
    title: "Fold Paper 42 Times → It Reaches the Moon",
    description:
      "A standard sheet of paper is about 0.1 mm thick. Theoretically doubling the thickness with every fold (0.1 mm × 2^n): 10 folds is ~10 cm (a thick book), 27 folds is ~13.4 km (taller than Mount Everest at 8.85 km), 30 folds is ~107 km (past the Kármán line / edge of space), and 42 folds reaches ~439,804 km — past the Moon at ~384,400 km! You cannot physically fold paper 42 times, but the math shows how fast exponential growth explodes. Log-scale simplified 3D model.\n\n#shorts #physics #exponential #math #science",
    tags: ["fold paper 42 times moon", "exponential growth explained", "paper folding math", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    // Stok (2027-01-02, tur 2) — anlatım beats.mts ile ölçüldü (28.78 s)
    id: "whip-crack-sonic-boom-seed355",
    channel: "physics",
    niche: "whip-crack-sonic-boom",
    seed: 355,
    seconds: 31,
    hook: "WHY DOES A WHIP CRACK?",
    narration:
      "Why does a simple leather whip make a loud crack like a tiny thunderclap? Watch the wave travel down the tapered tail as the handle snaps back. The loop carries momentum forward, while the tail gets thinner and lighter toward the tip. With less mass to move, the same energy speeds the tip up dramatically. At the very end, the tip breaks three hundred forty-three meters per second, the speed of sound. That tiny shockwave in the air is a mini sonic boom. Comment WHIP.",
    title: "A Whip Crack Is Actually a Mini Sonic Boom",
    description:
      "Why does a leather whip make a sharp crack? Snapping the handle sends a traveling loop down the tapered tail. Because the whip gets thinner and lighter toward the tip while momentum and energy travel forward, the tip accelerates dramatically (McMillen & Goriely, Physical Review Letters, 2002). At the end, the tip breaks the speed of sound (~343 m/s at 20 °C), creating a tiny conical shockwave — a miniature sonic boom. Slow motion; simplified wave model.\n\n#shorts #physics #sonicboom #whipcrack #science",
    tags: ["why does a whip crack", "whip sonic boom", "speed of sound whip", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    // Stok (2027-01-02, tur 2) — anlatım beats.mts ile ölçüldü (29.35 s)
    id: "kettle-whistle-vortex-seed356",
    channel: "physics",
    niche: "kettle-whistle-vortex",
    seed: 356,
    seconds: 32,
    hook: "WHY DOES A KETTLE WHISTLE?",
    narration:
      "Why does a tea kettle suddenly start whistling right as the water boils? Watch steam rush through the two thin metal plates inside the spout. Fast steam squeezes through the first hole and forms a tiny jet across the gap. As it hits the second hole, the jet starts oscillating back and forth in rapid pulses. Those fast pressure pulses vibrate the air at a pitch your ears hear as a whistle. No reed, no moving parts, just a jet of steam and two holes. Comment STEAM.",
    title: "Why a Tea Kettle Whistles With No Moving Parts",
    description:
      "Inside a whistling kettle spout sit two closely spaced thin metal plates with small holes. As boiling water forces fast steam through the first hole, it forms a narrow jet across the gap. At high speed, that jet becomes unstable at the second hole and sheds alternating vortices in rapid pulses (Henrywood & Agarwal, Physics of Fluids, 2013), turning steady steam into periodic pressure waves we hear as a whistle. Slowed down; simplified vortex model.\n\n#shorts #physics #kettle #acoustics #science",
    tags: ["why does a kettle whistle", "kettle whistle physics", "vortex shedding sound", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    // Stok (2027-01-02, tur 2) — anlatım beats.mts ile ölçüldü (31.03 s)
    id: "static-vs-rolling-car-seed357",
    channel: "physics",
    niche: "static-vs-rolling-car",
    seed: 357,
    seconds: 33,
    hook: "HARD TO START, EASY TO ROLL?",
    narration:
      "Why is a stalled car so hard to start pushing, yet much easier once it rolls? At rest, you have to overcome both inertia and static friction in the tires and bearings. In this example, breaking it free takes around six hundred newtons of steady push. Once the wheels start turning, rolling resistance drops far lower than the starting force. Keeping it moving at walking speed can take under two hundred newtons instead. The hardest part of moving heavy things is always the first inch. Comment PUSH.",
    title: "Why Pushing a Car From Rest Takes 3× More Force",
    description:
      "Why is a stalled car hardest to push during the very first inch? From a dead stop, you must overcome both inertia (accelerating ~1,500 kg from rest) and static breakaway friction in the tires and wheel bearings — around 600 N in this example. Once the wheels roll at a steady walking pace, you only fight rolling resistance (typically C_rr ≈ 0.012 on level asphalt → ~177 N, under 200 N). Example 1,500 kg car on level asphalt; simplified 3D model.\n\n#shorts #physics #friction #inertia #science",
    tags: ["static vs rolling friction", "pushing a car physics", "rolling resistance explained", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    // Stok (2027-01-02, tur 2) — anlatım beats.mts ile ölçüldü (28.68 s)
    id: "spinning-egg-raw-vs-boiled-seed358",
    channel: "physics",
    niche: "spinning-egg-raw-vs-boiled",
    seed: 358,
    seconds: 31,
    hook: "RAW VS BOILED EGG TEST",
    narration:
      "How can you tell a raw egg from a hard-boiled egg without cracking the shell? Spin both eggs on a table, then tap each one for half a second to stop it. The boiled egg is solid all the way through, so the whole egg stops dead. Inside the raw egg, the liquid yolk and white keep swirling by inertia. The moment you lift your finger, that spinning liquid drags the shell back into motion. Same shell, different insides, pure inertia. Comment EGG if you have tried this.",
    title: "Raw vs Boiled Egg: The 1-Second Spin Trick",
    description:
      "How do you tell a raw egg from a hard-boiled egg without cracking it? Spin both on a flat table, tap each shell for half a second to stop it, and let go. The hard-boiled egg is solid throughout, so stopping the shell stops the entire mass and it stays still. Inside the raw egg, the liquid yolk and white keep swirling by rotational inertia; when you lift your finger, internal fluid drag pulls the shell right back into a spin. Simplified 3D model.\n\n#shorts #physics #inertia #eggtrick #science",
    tags: ["raw vs boiled egg spin test", "rotational inertia egg", "physics kitchen trick", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    // Stok (2027-01-02) — acil stok takviyesi; anlatım beats.mts ile ölçüldü (27.28 s)
    id: "bus-brake-inertia-seed353",
    channel: "physics",
    niche: "bus-brake-inertia",
    seed: 353,
    seconds: 30,
    hook: "WHY DO YOU LURCH FORWARD?",
    narration:
      "Why do you lurch forward the second your bus hits the brakes? It feels like something pushed you forward. Nothing did. Before braking, both the bus and your body move together at thirty kilometers per hour. When the brakes bite, friction slows the bus floor underneath your shoes. Your upper body keeps moving forward by inertia until a pole or strap stops you. No mystery push, just Newton's first law. Comment BUS if you always grab a pole.",
    title: "Why You Lurch Forward When a Bus Brakes",
    description:
      "Why do you lurch forward the second a bus hits the brakes? It feels like an invisible push, but nothing pushed you forward. Before braking, both the bus and your body are moving together (30 km/h in this example). When the brakes bite, floor friction slows your feet along with the bus, while your upper body keeps moving forward by inertia (Newton's first law) until a grab pole, strap, or seat belt applies a backward force. Simplified rigid-body 3D model.\n\n#shorts #physics #inertia #newtonslaws #science",
    tags: ["why do you lurch forward on a bus", "inertia explained", "newtons first law", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    // Stok (2027-01-02) — acil stok takviyesi; anlatım beats.mts ile ölçüldü (31.3 s)
    id: "mountain-boiling-point-seed354",
    channel: "physics",
    niche: "mountain-boiling-point",
    seed: 354,
    seconds: 34,
    hook: "WHY WATER BOILS AT 90°C?",
    narration:
      "Why does water boil at a lower temperature on top of a mountain? At sea level, air pushes down on the water with about one hundred one kilopascals. To boil, bubbles inside the pot have to push back just as hard, at one hundred degrees. Climb three thousand meters up, and air pressure drops to about seventy kilopascals. With less air pressing down, bubbles escape early at roughly ninety degrees Celsius. Cooler boiling water means pasta and eggs cook slower up high. Comment BOIL.",
    title: "Why Water Boils at 90°C on a Mountain",
    description:
      "Water boils when the vapor pressure inside bubbles matches the surrounding air pressure. At sea level (about 101.3 kPa), pure water boils at 100 °C (212 °F). Climb to 3,000 meters (~9,840 ft), and standard atmospheric pressure drops to roughly 70 kPa, so bubbles can form and escape at about 90 °C (194 °F). Because the boiling water is 10 °C cooler, foods like pasta and eggs take longer to cook at high altitude. Pure water, standard atmosphere; simplified 3D model.\n\n#shorts #physics #boilingpoint #altitude #science",
    tags: ["why does water boil faster on a mountain", "boiling point altitude", "air pressure boiling", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    // Stok (2026-12-25, tur 3) — anlatım beats.mts ile ölçüldü (27.75 s)
    id: "swing-pump-seed352",
    channel: "physics",
    niche: "swing-pump",
    seed: 352,
    seconds: 30,
    hook: "NOBODY IS PUSHING. HOW?",
    narration:
      "Nobody is pushing this swing, yet it climbs higher and higher. How? Hold still, and air drag and friction shrink every swing. Now crouch at the top, and stand up as you pass the bottom. Down there the swing pulls hardest, so lifting your body takes extra work. Your legs pay it. Crouching at the top gives back less than standing cost. The difference stays in the swing. So it is timing, not a push. Comment SWING if you pump standing or sitting.",
    title: "How You Pump a Swing Higher With No Push",
    description:
      "Nobody pushes, yet the swing climbs. When you ride standing, you crouch at the top of each swing and stand up as you pass the bottom. At the bottom you feel heavier, so lifting your body takes extra work from your legs. At the top you feel lighter, so crouching gives back less than that. The difference stays in the swing, pass after pass. Hold still and air drag and friction shrink every swing instead (exaggerated here). Our example rider's body weight rises about 24 cm. Pumping while seated works by leaning, which isn't shown. Simplified pendulum model.\n\n#shorts #physics #swing #science #energy",
    tags: ["how does pumping a swing work", "swing physics", "pendulum energy", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "magnifier-leaf-seed349",
    channel: "physics",
    niche: "magnifier-leaf",
    seed: 349,
    seconds: 30,
    hook: "HOW DOES A LENS BURN?",
    narration:
      "Why can a small lens burn a leaf when sunlight alone cannot? Sunlight brings about a thousand watts to every square meter. A ten centimeter lens bends all the light hitting it toward one point. At the focus, that light squeezes into a spot about two millimeters wide. That is roughly three thousand times more concentrated, so the leaf heats up fast. Same energy, much smaller spot. Never aim one at eyes. Comment FOCUS.",
    title: "How a Magnifying Glass Burns a Leaf",
    description:
      "Clear-sky sunlight brings about 1,000 watts to every square meter of ground. Spread out like that, it only warms a leaf. A 10 cm magnifying glass collects the light falling on it (about 8 W) and bends all of it toward one point. At the focus, with a focal length around 20 cm, that light squeezes into an image of the Sun about 2 mm wide: roughly 2,900 times more concentrated, so the leaf heats up fast. Same energy, much smaller spot. Never aim a lens at anyone's eyes. Lens losses ignored; drawing not to scale.\n\n#shorts #physics #light #optics #science",
    tags: ["how does a magnifying glass burn", "focusing sunlight", "lens focal point", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "rubber-band-snap-seed348",
    channel: "physics",
    niche: "rubber-band-snap",
    seed: 348,
    seconds: 27,
    hook: "WHY DOES IT SNAP BACK?",
    narration:
      "Stretch a rubber band and let go, and it snaps right back. Why? Inside, rubber is a tangle of long, coiled molecule chains. Stretching pulls those chains nearly straight and stores energy. Heat keeps them jiggling, and that jiggling tugs them back toward a tangle. Let go, and the band snaps back to its shape. Rubber pulls back because tangled is its natural state. Comment SNAP.",
    title: "Why a Stretched Rubber Band Snaps Back",
    description:
      "Rubber is a network of long, coiled molecule chains tied together at cross-links. Stretching a rubber band pulls those chains nearly straight, and the work you do is stored as elastic energy. The chains never stop jiggling from heat, and that random motion keeps tugging them back toward a tangle, because there are far more tangled shapes than straight ones. Let go, and the stored energy snaps the band back to its shape. Chains enlarged and shown schematically; not to scale.\n\n#shorts #physics #materials #rubber #science",
    tags: ["why does a rubber band snap back", "entropic elasticity", "polymer chains", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "rubber-vs-clay-seed347",
    channel: "physics",
    niche: "rubber-vs-clay",
    seed: 347,
    seconds: 30,
    hook: "WHY DOES ONLY ONE BOUNCE?",
    narration:
      "Drop a rubber ball and a clay ball from the same height. Only one comes back. Both hit the floor with the same energy of motion. The rubber ball squashes, then springs back and returns most of that energy. The clay squashes and stays squashed. Its energy turns into heat and a dent. Here the rubber ball rebounds to about seventy percent of its drop height. Bounce comes from springing back, not from being soft. Comment BOUNCE.",
    title: "Why a Rubber Ball Bounces but Clay Just Splats",
    description:
      "Drop a rubber ball and a clay ball, both 50 g, from 1 m. Each hits the floor with the same energy, about 0.49 J. The rubber ball squashes for a split second, then springs back and returns most of that energy, so it rebounds to roughly 72% of its drop height (assuming a coefficient of restitution of about 0.85). The clay squashes and stays squashed: its energy goes into a permanent dent and a little heat, so it doesn't come back up. Bounce comes from springing back, not from being soft. Air drag ignored; shown in slow motion; squash exaggerated.\n\n#shorts #physics #energy #collisions #science",
    tags: ["why do rubber balls bounce", "elastic vs inelastic collision", "coefficient of restitution", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "bent-straw-seed346",
    channel: "physics",
    niche: "bent-straw",
    seed: 346,
    seconds: 26,
    hook: "IS THE STRAW BROKEN?",
    narration:
      "Put a straw in a glass of water and it looks snapped at the surface. Light travels about twenty five percent slower in water than in air. When light leaves the water at an angle, it bends at the surface. Your brain assumes light always travels in straight lines. So it traces the light back to a spot higher than the real straw. The straw is fine. The light bent. Comment BENT.",
    title: "Why a Straw Looks Broken in a Glass of Water",
    description:
      "A straw in a glass of water looks snapped at the surface, but it's perfectly straight. Light travels at about 75% of its air speed in water (refractive index ≈ 1.33). When light from the underwater part of the straw leaves the water at an angle, it bends at the surface (Snell's law). Your brain assumes light travels in straight lines, so it traces the ray straight back, to a spot higher than where the straw really is. The light bent, not the straw. Ray solved with Snell's law for one point; glass-wall refraction ignored; side view, not to scale.\n\n#shorts #physics #light #refraction #science",
    tags: ["why does a straw look bent in water", "refraction explained", "snells law", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "skier-tuck-seed345",
    channel: "physics",
    niche: "skier-tuck",
    seed: 345,
    seconds: 26,
    hook: "WHY DO SKIERS CROUCH?",
    narration:
      "Skiers crouch into a tight tuck to go faster downhill. At high speed, air drag is the biggest force holding them back. Drag grows with the area you push through the air. In this example, standing tall has more than twice the drag area of a tuck. Less drag means the skier keeps speeding up, to a higher top speed. That is why racers tuck between turns. Comment TUCK.",
    title: "Why Skiers Crouch to Go Faster Downhill",
    description:
      "Why do ski racers crouch into a tuck? At high speed, air drag is the biggest force holding a skier back, and drag grows with the area you push through the air: F = ½ρ·CdA·v². With example drag areas of about 0.60 m² standing and 0.25 m² in a tuck, at 25 m/s (90 km/h) the drag is about 225 N standing versus 94 N tucked. In an idealized run where drag balances the downhill pull (snow friction ignored), top speed scales with 1/√(drag area), so the tuck tops out about 1.5× faster. Example values; figures simplified and not to scale.\n\n#shorts #physics #skiing #drag #science",
    tags: ["why do skiers tuck", "air drag skiing", "frontal area drag", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "cloud-vs-raindrop-seed344",
    channel: "physics",
    niche: "cloud-vs-raindrop",
    seed: 344,
    seconds: 29,
    hook: "WHY DO CLOUDS FLOAT?",
    narration:
      "A cloud can hold tons of water, so why does it not fall? Cloud droplets are tiny, about two hundredths of a millimeter across. For something that small, air drag nearly cancels its weight. So a cloud droplet falls about one centimeter per second, and rising air holds it up. A two millimeter raindrop falls about six and a half meters per second. Size decides it: tiny drops float, big drops fall. Comment RAIN.",
    title: "Why Clouds Float When They Hold Tons of Water",
    description:
      "A cloud can hold tons of water, yet it floats. The trick is size. Cloud droplets are about 0.02 mm across, and for something that small, air drag balances its weight at a tiny speed: about 1 cm per second in still air, slower than the air rising inside most clouds. When droplets merge into a 2 mm raindrop (about a million droplets' worth of water), weight wins by far, and it falls at about 6.5 m/s (Gunn & Kinzer, 1949). Tiny drops float; big drops fall. Drop sizes not to scale; motion looped for display; force arrows schematic.\n\n#shorts #physics #weather #rain #science",
    tags: ["why do clouds float", "terminal velocity raindrop", "air drag", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "hammer-impact-seed343",
    channel: "physics",
    niche: "hammer-impact",
    seed: 343,
    seconds: 30,
    hook: "THUMB vs HAMMER",
    narration:
      "You can push a nail with your thumb all day, but one hammer swing drives it in. The hammer head carries momentum: its mass times its speed. Example: a half kilogram head moving ten meters per second. The nail stops it in about one thousandth of a second. Force equals momentum divided by stopping time: about five thousand newtons. Your thumb pushes maybe fifty. Short impact time is the trick. Comment NAIL.",
    title: "Why One Hammer Swing Beats Pushing All Day",
    description:
      "Why can one hammer swing drive a nail you can't push in with your thumb? The hammer head carries momentum, mass times speed. With example values, a 0.5 kg head moving at 10 m/s has 5 kg·m/s of momentum. When it hits the nail it stops in about a thousandth of a second, and the average force is momentum divided by stopping time: 5 ÷ 0.001 ≈ 5,000 N, about a hundred times a firm thumb push (taken as ≈ 50 N). Same momentum, shorter stop, much more force. Example values throughout; real impact times depend on the nail, wood and hammer. Swing eased, not to scale.\n\n#shorts #physics #momentum #force #science",
    tags: ["how does a hammer work", "impulse momentum", "force and impact time", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "ice-floats-seed342",
    channel: "physics",
    niche: "ice-floats",
    seed: 342,
    seconds: 29,
    hook: "WHY DOES ICE FLOAT?",
    narration:
      "Almost every solid sinks in its own liquid, but ice floats. When water freezes, its molecules lock into an open, hexagonal pattern. That pattern takes up about nine percent more space than liquid water. Same mass, more volume, so ice is less dense than the water around it. That is why about nine tenths of an iceberg hides below the surface. Lakes freeze from the top down, not the bottom up. Comment ICE.",
    title: "Why Ice Floats When Most Frozen Solids Sink",
    description:
      "Most substances get denser when they freeze, so their solid sinks in their own liquid. Water is a famous exception. As it freezes, hydrogen bonds lock the molecules into an open, hexagonal lattice that takes up about 9% more space than liquid water. The same mass in more volume means ice is less dense (about 0.92 g/cm³ vs 1.00 g/cm³), so it floats, with roughly 92% below the surface in fresh water and about nine tenths for an iceberg in seawater. Because the ice stays on top, lakes freeze from the top down and the water underneath stays liquid. Molecules drawn schematically (only a few shown, not to scale); cube bobbing eased.\n\n#shorts #physics #water #ice #science",
    tags: ["why does ice float", "water density", "hydrogen bonds", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "door-torque-seed341",
    channel: "physics",
    niche: "door-torque",
    seed: 341,
    seconds: 26,
    hook: "WHY IS THIS SO HARD?",
    narration:
      "Why is a door so hard to push near the hinges? Turning a door takes torque: force times distance from the hinge. Push at the handle, eighty centimeters out, and a small force is enough. Push ten centimeters from the hinge, and you need eight times the force. Same door, same turning effect, but a much shorter lever arm. That is why handles sit far from the hinges. Comment HINGE.",
    title: "Why Pushing a Door Near the Hinges Is So Hard",
    description:
      "Turning a door takes torque: the force you push with multiplied by how far from the hinge you push (the lever arm). In this example the door needs about 8 newton-meters to start swinging. Push at the handle, 0.8 m from the hinge, and 10 N is enough. Push just 0.1 m from the hinge, and you need 80 N, eight times the force, for exactly the same turning effect. That's why door handles sit on the side far from the hinges. Example door and torque; push shown at right angles to the door; swing motion eased.\n\n#shorts #physics #torque #levers #science",
    tags: ["why is a door hard to push near the hinge", "torque explained", "lever arm", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "straw-pressure-seed340",
    channel: "physics",
    niche: "straw-pressure",
    seed: 340,
    seconds: 23,
    hook: "HOW DOES A STRAW WORK?",
    narration:
      "Why can you drink through a straw? You do not actually pull the drink up. When you sip, you lower the air pressure inside the straw. The air outside keeps pressing down on the drink with about one hundred kilopascals. That outside push shoves the drink up the straw toward your mouth. No outside air, no straw trick. Comment SIP.",
    title: "You Don't Suck a Drink Up a Straw — Air Pushes It",
    description:
      "When you sip, you don't pull the drink up — you lower the air pressure inside the straw a little. The air outside still presses on the open surface of the drink with about 101 kilopascals at sea level, and that pressure difference pushes the drink up the straw. The lift is height = pressure difference ÷ (density × g): about 1 kilopascal raises water about 10 centimeters. That's also why there's a limit: even a perfect vacuum could only lift water about 10.3 meters, and on the Moon, with no air pressing on the drink, a straw wouldn't work. Water-like drink assumed; air particles illustrative, not to scale.\n\n#shorts #physics #airpressure #science #straw",
    tags: ["how does a straw work", "air pressure explained", "atmospheric pressure", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "ship-float-seed339",
    channel: "physics",
    niche: "ship-float",
    seed: 339,
    seconds: 27,
    hook: "HOW DOES STEEL FLOAT?",
    narration:
      "How does a steel ship weighing thousands of tons float? Steel is about eight times denser than water, so a solid block sinks. But a hull is mostly air, shaped like a giant bowl. It sinks until it pushes aside water that weighs as much as the whole ship. Then the water pushes up with exactly that much force, and it floats. Pierce the hull, water fills the air space, and it sinks. Comment FLOAT.",
    title: "Why a Steel Ship Floats but a Steel Block Sinks",
    description:
      "Steel is about 7.85 times denser than water, so a solid steel block sinks: a 6-tonne block is only 0.76 cubic meters and can push aside at most 0.76 tonnes of water. Shape the same 6 tonnes of steel into a hull, and most of its volume is air. Archimedes' principle: water pushes up on an object with a force equal to the weight of the water it pushes aside. The example hull (3 m × 2 m) sinks until it has pushed aside 6 cubic meters — 6 tonnes — of fresh water, about 1 meter deep, and then buoyancy equals weight and it floats. Flood the hull and the air space fills with water, so it sinks. Example numbers; fresh water; rise in water level, sloshing and drag not shown; not to scale.\n\n#shorts #physics #buoyancy #archimedes #science",
    tags: ["why do ships float", "archimedes principle", "buoyancy explained", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "tightrope-pole-seed338",
    channel: "physics",
    niche: "tightrope-pole",
    seed: 338,
    seconds: 23,
    hook: "WHY THE LONG POLE?",
    narration:
      "Why do tightrope walkers carry a long, heavy pole? When you lean, gravity tips you over faster and faster. A long pole spreads mass far out to the sides. That makes you much harder to rotate, so the tipping slows down. Slower tipping buys time to shift your weight and recover. Same lean, more time to fix it. Comment BALANCE.",
    title: "Why Tightrope Walkers Carry a Long Pole",
    description:
      "A walker on a rope balances like an upside-down pendulum: once you lean, gravity pulls you over faster and faster. A long pole puts mass far out to the sides, which greatly raises your moment of inertia — your resistance to being rotated — while adding little extra tipping force. Example numbers: a 70 kg walker with the center of mass 1 m above the rope, and an 8 m, 14 kg pole held at the same height, which makes the walker about 2.3 times harder to rotate. Starting from a 2° lean, reaching 25° takes about 1.0 s without the pole and about 1.4 s with it — extra time to shift weight and recover. Simple inverted-pendulum model; real walkers also let the pole droop and twist it to push back, which helps even more. Replays shown at half speed.\n\n#shorts #physics #balance #inertia #science",
    tags: ["why tightrope walkers carry a pole", "moment of inertia", "balance physics", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "curve-grip-seed337",
    channel: "physics",
    niche: "curve-grip",
    seed: 337,
    seconds: 23,
    hook: "2× SPEED = 4× GRIP",
    narration:
      "Take a curve twice as fast, and your tires need four times the grip. To turn, the tires must push the car sideways, toward the inside. That push grows with your speed squared. But tire grip has a limit set by friction. Go past it, and the car slides wide, off the curve. Slow down before the curve, not in it. Comment GRIP.",
    title: "Why Your Car Slides Wide in a Fast Curve",
    description:
      "To follow a curve, a car needs a sideways push toward the inside of the turn, and only the tires' grip on the road can supply it. That push equals speed squared divided by the curve's radius — so double the speed and you need four times the grip. Example curve: 164 ft (50 m) radius on a dry road with a grip limit of about 0.8 g. At 25 mph the car needs about 0.26 g; at 40 mph, 0.65 g; at 50 mph, 1.02 g — more than the tires can give, so the car follows a wider arc and runs off the road. The top speed for this example curve is about 44 mph. Simplified model: no braking, weight transfer or detailed tire behavior; wet or icy roads have far less grip. Top view, car enlarged.\n\n#shorts #physics #driving #friction #science",
    tags: ["why cars slide in curves", "centripetal force driving", "tire grip physics", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "ladder-slip-seed336",
    channel: "physics",
    niche: "ladder-slip",
    seed: 336,
    seconds: 22,
    hook: "WHY LADDERS SLIP",
    narration:
      "Why does a ladder suddenly slide out from under you? The wall pushes the top of the ladder outward. Only friction at the floor holds the feet in place. The flatter the ladder, the harder that outward push gets. Past a critical angle, friction cannot keep up, and the feet slip. Keep it steep, about seventy five degrees. Comment LADDER.",
    title: "Why a Ladder Suddenly Slips Out at the Bottom",
    description:
      "A ladder leaning on a wall is held by three things: its weight, the wall pushing on its top, and the floor under its feet. Taking torques about the feet, the wall's push is half the weight times the cotangent of the angle — so the flatter the ladder, the harder the wall pushes the top outward. Only floor friction keeps the feet from sliding, and friction has a maximum: the friction coefficient times the weight. In this example (friction coefficient 0.4, smooth wall, uniform ladder, no one climbing) the friction needed passes that limit below about 51°, and the feet slip. At about 75° — the common 4-to-1 setup rule — it needs only 0.13 of the weight. Idealized model; real floors, feet, wall friction and a climber's position change the numbers. Fall motion illustrative.\n\n#shorts #physics #friction #ladder #science",
    tags: ["why do ladders slip", "ladder angle physics", "static friction", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "magnus-curve-seed335",
    channel: "physics",
    niche: "magnus-curve",
    seed: 335,
    seconds: 25,
    hook: "WHY DOES IT CURVE?",
    narration:
      "Why does a spinning ball curve instead of flying straight? As it spins, it drags a thin layer of air around with it. On one side, the spin moves with the passing air, so the air speeds up. On the other side, it fights the air, so the air slows down. Faster air means lower pressure, so the ball gets pushed toward that side. That is the Magnus effect. Comment CURVE.",
    title: "Why a Spinning Ball Curves in the Air",
    description:
      "A spinning ball drags a thin boundary layer of air around with it. Seen from the ball, air streams past. On the side where the surface spins along with that stream, the air is sped up; on the other side the surface works against it and the air is slowed. Faster-moving air has lower pressure (Bernoulli), so the pressure is lower on the fast side and the ball is pushed sideways toward it — the Magnus effect behind curving free kicks, topspin and curveballs. The close-up uses a simplified 2D ideal-flow model (flow around a spinning cylinder with circulation); real balls also shed an asymmetric wake that adds to the push, and seams and speed change the size of the effect. The top-view path is illustrative; no wind; values qualitative.\n\n#shorts #physics #magnuseffect #soccer #science",
    tags: ["magnus effect", "why does a spinning ball curve", "free kick physics", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "orbit-falling-seed334",
    channel: "physics",
    niche: "orbit-falling",
    seed: 334,
    seconds: 27,
    hook: "STILL 89% GRAVITY?",
    narration:
      "Astronauts on the space station still feel almost ninety percent of Earth gravity. Four hundred kilometers up, gravity is only about eleven percent weaker. So why do they float? The station is falling, nonstop. It also races sideways at almost eight kilometers per second. So it keeps falling toward Earth, and keeps missing it. Everything inside falls together, so it all floats. Comment ORBIT.",
    title: "Why Astronauts Float With 89% of Earth's Gravity",
    description:
      "The space station orbits about 400 km up. Earth's radius is about 6,371 km, so gravity there is (6,371 ÷ 6,771)² ≈ 0.89 of what you feel on the ground — only about 11% weaker. Astronauts float because the station is in free fall. Newton's cannon thought experiment (no air): fire sideways at 4.6 km/s from that height and the ball hits Earth; at 6.9 km/s it lands much farther around; at about 7.7 km/s the ground curves away as fast as the ball falls, so it keeps falling and keeps missing — an orbit of about 92 minutes. The station, the astronauts and everything inside fall together, so nothing presses on anything: they float. Orbit height drawn to scale; station size exaggerated; trajectories computed numerically.\n\n#shorts #physics #space #orbit #science",
    tags: ["why do astronauts float", "orbit explained", "newton's cannon", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "tablecloth-yank-seed333",
    channel: "physics",
    niche: "tablecloth-yank",
    seed: 333,
    seconds: 28,
    hook: "CAN YOU YANK IT?",
    narration:
      "Can you yank a tablecloth out from under a plate and leave it there? Friction from the cloth drags the plate, but only while the cloth moves under it. Pull slowly, and friction has time to drag the plate right off the table. Yank it out in a tenth of a second, and friction barely gets to act. The plate shifts about two and a half centimeters, then stops. Short push time, tiny motion. That is inertia. Comment YANK.",
    title: "Why the Tablecloth Trick Leaves the Plate Behind",
    description:
      "Assumed friction coefficient 0.25 between cloth and plate (and plate and table), so friction can push the plate at most 0.25 × 9.81 ≈ 2.45 m/s². Pull slowly — about 3 seconds — and the cloth's gentle acceleration stays below that limit, so friction carries the plate along and off the edge. Yank the cloth out in 0.1 s instead and friction only acts for that tenth of a second: the plate reaches about 0.25 m/s and moves about 1.2 cm, then slides about 1.2 cm more on the table before stopping — roughly 2.5 cm in total. Same friction, far less time, far less push: that's inertia. Simplified: real friction varies with the cloth, plate and table; the fast pull is shown in 10× slow motion.\n\n#shorts #physics #inertia #friction #science",
    tags: ["tablecloth trick physics", "inertia explained", "friction and impulse", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "siren-doppler-seed332",
    channel: "physics",
    niche: "siren-doppler",
    seed: 332,
    seconds: 29,
    hook: "WHY DOES THE PITCH DROP?",
    narration:
      "Why does a siren drop its pitch the moment it passes you? The siren never changes. It sends out the same seven hundred waves every second. Driving toward you, each new wave starts closer, so the crests bunch up. Behind it, the crests stretch apart, so fewer reach you each second. At thirty meters per second, seven hundred hertz sounds like seven sixty seven, then six forty four. That is the Doppler effect. Comment PITCH.",
    title: "Why a Siren's Pitch Drops as It Passes You",
    description:
      "Example siren: 700 Hz, on an ambulance driving at 30 m/s (108 km/h, about 67 mph), with sound moving at 343 m/s in still air at about 20 °C. The siren always sends out 700 waves a second, but each new crest starts from a spot closer to you while it approaches, so the crests arrive bunched up: f = 700 × 343 ÷ (343 − 30) ≈ 767 Hz head-on. Once it passes, the crests stretch apart: 700 × 343 ÷ (343 + 30) ≈ 644 Hz. The pitch you hear shifts smoothly from one to the other as the angle changes. Simplified diagram: the car's speed is drawn about 4× faster relative to the waves so the bunching is easy to see; no wind, straight road.\n\n#shorts #physics #dopplereffect #sound #science",
    tags: ["doppler effect", "why siren pitch changes", "sound waves physics", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "crumple-zone-seed331",
    channel: "physics",
    niche: "crumple-zone",
    seed: 331,
    seconds: 29,
    hook: "WHY CRUMPLE?",
    narration:
      "Why do modern cars crumple so easily in a crash? It saves you. Two identical cars hit a wall at fifty kilometers per hour. Both must lose the exact same momentum, all the way to zero. The rigid car stops in about a hundredth of a second, so the force is huge. The crumpling car takes ten times longer to stop, so the force drops to a tenth. Same stop, more time, less force. Comment CRASH.",
    title: "Why Cars Are Built to Crumple in a Crash",
    description:
      "Two identical 1,500 kg cars hit a wall at 50 km/h. Both have to lose the same momentum — about 20,800 kg·m/s — no matter what. Momentum change equals average force × time, so the only thing a car can change is how long the stop takes. With an illustrative 0.01 s stop, the rigid car feels an average force of about 2,100 kN; a crumple zone that stretches the stop to 0.1 s cuts it to about 210 kN — one tenth. The front folds up on purpose while the cabin (the safety cell) stays intact. Simplified: real crash pulses aren't rectangles and real stop times vary; seat belts and airbags stretch the stopping time for the people inside even further. Shown in 15× slow motion.\n\n#shorts #physics #carsafety #momentum #science",
    tags: ["crumple zone physics", "impulse and momentum", "car crash physics", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "thunder-delay-seed330",
    channel: "physics",
    niche: "thunder-delay",
    seed: 330,
    seconds: 30,
    hook: "WHY THE DELAY?",
    narration:
      "You see the lightning first, then hear the thunder. Why the delay? Both start at the same instant, three kilometers away. Light covers that in about a hundred thousandth of a second, so the flash is instant. Sound crawls at about three hundred forty three meters per second, so the thunder takes almost nine seconds. Count the seconds and divide by three, and you get the distance in kilometers. Divide by five for miles instead. Comment THUNDER.",
    title: "Why Thunder Comes Seconds After the Lightning",
    description:
      "Lightning and thunder happen at the same instant, but they travel at wildly different speeds. From a strike 3 km away, the light reaches you in about 0.00001 s — effectively instantly. Sound moves at about 343 m/s in air (around 20 °C), so the thunder needs about 8.7 seconds to cover the same 3 km, shown here in real time. That gives a handy rule of thumb: count the seconds from flash to bang and divide by 3 for kilometers, or by 5 for miles (8.7 ÷ 5 ≈ 1.75 mi; the exact distance is 1.86 mi). The speed of sound changes a little with temperature.\n\n#shorts #physics #lightning #thunder #science",
    tags: ["lightning and thunder delay", "speed of sound vs light", "how far away is lightning", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "skydiver-terminal-seed329",
    channel: "physics",
    niche: "skydiver-terminal",
    seed: 329,
    seconds: 29,
    hook: "WHY DO YOU STOP SPEEDING UP?",
    narration:
      "Jump from a plane. Why do you stop speeding up? Gravity pulls you down with the same force the whole way. But air pushes back harder the faster you fall, four times harder at double the speed. Belly down, at about one hundred twenty miles per hour, air drag equals your weight, so you stop speeding up. Turn head down, with less body facing the air, and you can reach about one hundred eighty. That top speed is called terminal velocity. Comment FALL.",
    title: "Why Skydivers Stop Speeding Up at 120 mph",
    description:
      "Gravity pulls a skydiver down with the same force the whole way, but air drag grows with the square of speed — double the speed, four times the drag. Belly-down, drag catches up with your weight at a typical 120 mph or so; with the forces balanced you stop speeding up. That speed is terminal velocity. Turn head-down and much less of your body faces the air, so drag needs a higher speed to balance your weight: around 150–180 mph is typical for head-down flying. Simplified model: drag ∝ speed², constant air density (real air thins with height), speeds shown in real time from an assumed 4,000 m exit.\n\n#shorts #physics #skydiving #terminalvelocity #science",
    tags: ["terminal velocity", "skydiver speed", "air resistance", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "throw-angle-45-seed328",
    channel: "physics",
    niche: "throw-angle-45",
    seed: 328,
    seconds: 29,
    hook: "WHICH ANGLE WINS?",
    narration:
      "Throw a ball as far as you can. Which angle wins? Watch three throws at the same speed. Thirty degrees stays low, and lands about thirty five meters out. Sixty degrees flies high, but lands at the same thirty five meters. Forty five degrees splits the speed best between up and forward, so it goes farthest, about forty one meters. That is without air. Real throws do best a little lower. Comment ANGLE.",
    title: "Why 45° Throws the Farthest (Without Air)",
    description:
      "Throw a ball at 20 m/s and the angle decides how far it goes. With no air and the same launch and landing height, 30° lands about 35.3 m away and 60° lands at exactly the same 35.3 m — one stays low and fast, the other hangs in the air longer. 45° splits the speed best between going up (time in the air) and going forward, so it goes farthest: about 40.8 m (range = v² · sin 2θ / g). Real throws have air drag and are released above the ground, so their best angle is a bit lower than 45°.\n\n#shorts #physics #projectilemotion #sports #science",
    tags: ["best angle to throw", "projectile range 45 degrees", "projectile motion", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "anchor-pool-level-seed327",
    channel: "physics",
    niche: "anchor-pool-level",
    seed: 327,
    seconds: 27,
    hook: "RISE OR FALL?",
    narration:
      "Drop an anchor out of a boat in a pool. Does the water rise or fall? Watch the water line on the wall. In the boat, the anchor’s weight pushes the boat down, moving fifty liters of water aside. On the bottom, the steel only moves its own volume, about six liters. Less water is pushed aside, so the level drops. Floating, it moves its weight in water. Sunk, only its size. Comment ANCHOR.",
    title: "Throw the Anchor Overboard: Does the Pool Rise?",
    description:
      "Throw a boat's anchor into the pool and the water level goes down, not up. While the 50 kg steel anchor rides in the boat, its weight pushes the boat deeper, so the boat pushes aside 50 liters of water (a floating object displaces its own weight). On the bottom, the anchor only pushes aside its own volume — about 6.4 liters for steel at roughly 7,850 kg per cubic meter. About 44 liters less water is pushed aside, so the level drops (about 2 cm in a 2 m² pool). Archimedes' principle; level change and boat rise exaggerated on screen.\n\n#shorts #physics #archimedes #buoyancy #science",
    tags: ["archimedes principle", "boat anchor puzzle", "buoyancy physics", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "seesaw-torque-seed326",
    channel: "physics",
    niche: "seesaw-torque",
    seed: 326,
    seconds: 27,
    hook: "CAN THE CHILD WIN?",
    narration:
      "A light child and a heavy adult sit on a seesaw. Can the child win? Watch where each one sits. The adult weighs twice as much, and sits one meter from the middle. Now the child slides out to two meters, twice as far. What turns a seesaw is weight times distance, so now both sides match. Twenty kilograms at two meters balances forty kilograms at one. Comment SEESAW.",
    title: "How a 20 kg Kid Balances a 40 kg Adult on a Seesaw",
    description:
      "A 20 kg child can balance a 40 kg adult on a seesaw. What turns the plank is not weight alone but weight times distance from the pivot (torque). With both 1 m from the middle, the adult side wins: 40 × 1 beats 20 × 1. Slide the child out to 2 m and 20 × 2 = 40 × 1, so the plank sits level. Model: ideal seesaw — rigid plank, pivot at the centre, the plank's own weight ignored (it is centred), no friction.\n\n#shorts #physics #torque #levers #science",
    tags: ["seesaw physics", "torque explained", "lever balance", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "spring-stretch-energy-seed325",
    channel: "physics",
    niche: "spring-stretch-energy",
    seed: 325,
    seconds: 27,
    hook: "TWICE THE STRETCH = ?",
    narration:
      "Stretch a spring twice as far. Does it store twice the energy? Watch the force and the stored energy as it stretches. The pull grows in a straight line. Double the stretch, double the force. But energy is the force added up over the whole stretch. So double the stretch stores four times the energy, because it grows with the square. Three times the stretch stores nine times the energy. Comment SPRING.",
    title: "Stretch a Spring 2x Farther, Store 4x the Energy",
    description:
      "Stretch a spring twice as far and it pulls back twice as hard (Hooke's law, F = kx), but it stores four times the energy. The stored energy is the force added up over the whole stretch, which is the area under the straight force line: a triangle. Double the stretch and that triangle is twice as wide and twice as tall, so it holds four copies of the first one; triple it and it holds nine (E = ½kx²). Model: ideal spring within its elastic limit, slow stretch, spring mass ignored. Past the elastic limit a real spring bends permanently and the straight line no longer holds.\n\n#shorts #physics #hookeslaw #energy #science",
    tags: ["hooke's law", "spring potential energy", "elastic energy", "physics explained", "shorts"],
    categoryId: "28",
  },
  {
    id: "train-ball-toss-seed324",
    channel: "physics",
    niche: "train-ball-toss",
    seed: 324,
    seconds: 26,
    hook: "TOSS A BALL ON A MOVING TRAIN",
    narration:
      "Toss a ball straight up on a moving train. Does it land behind you? Watch the ball and the train together. Before you let go, the ball is already moving forward with the train. In the air, nothing pushes it backward, so it keeps that forward speed. You and the ball move forward together, so it drops right back into your hand. Seen from the platform, the same toss traces a curve. Comment TOSS.",
    title: "Why a Ball Tossed Up on a Train Lands in Your Hand",
    description:
      "Toss a ball straight up inside a smoothly moving train and it lands back in your hand, not behind you. Before you let go, the ball is already moving forward at the train's speed, and in the air nothing pushes it backward, so it keeps that forward speed — exactly like you and the train. Inside the train the toss looks straight up and down; seen from the platform the very same toss is a curve (a parabola). Model: steady 2.5 m/s train, ball tossed up at 5 m/s (about 1 second in the air, 1.27 m high), no air drag, motion slowed down. A train that speeds up, brakes or turns while the ball is in the air would change the result.\n\n#shorts #physics #inertia #relativity #science",
    tags: ["ball thrown on a moving train", "inertia physics", "frame of reference", "projectile motion", "shorts"],
    categoryId: "28",
  },
  {
    id: "disc-vs-ring-ramp-seed323",
    channel: "physics",
    niche: "disc-vs-ring-ramp",
    seed: 323,
    seconds: 27,
    hook: "DISC OR RING: WHICH WINS?",
    narration:
      "Race a solid disc and a ring down the same ramp. Which one wins? Same mass, same size, released together. The disc wins, every time. A ring keeps all its mass out at the rim, so more of its energy goes into spinning. The disc keeps more of its energy for rolling forward, so it speeds up faster. Size and mass do not change the result, only the shape does. Comment ROLL.",
    title: "Why a Solid Disc Always Beats a Ring Downhill",
    description:
      "Roll a solid disc and a ring of the same mass and size down the same ramp and the disc wins every time. A ring keeps all its mass at the rim (moment of inertia I = m r²), so half of the energy it gains goes into spinning; a solid disc (I = ½ m r²) puts two thirds into moving forward. Its acceleration is ⅔ g sinθ versus ½ g sinθ for the ring — on a 30° ramp 2.4 m long, about 1.21 s versus 1.40 s. Mass and radius cancel out, so a big heavy disc and a small light one tie. Rolling without slipping, no air drag; races shown slowed down.\n\n#shorts #physics #rolling #momentofinertia #science",
    tags: ["disc vs ring race", "rolling down a ramp", "moment of inertia", "rotational energy", "shorts"],
    categoryId: "28",
  },
  {
    id: "wine-glass-resonance-seed322",
    channel: "physics",
    niche: "wine-glass-resonance",
    seed: 322,
    seconds: 26,
    hook: "CAN SOUND SHATTER GLASS?",
    narration:
      "Can a sound really shatter a wine glass, without anything touching it? Watch the rim as a steady tone plays. Tap a glass and it rings at its own natural pitch. Play a tone at a different pitch, and the rim barely moves. Match that pitch exactly, and every push lands in time, so the wobble grows and grows. When the rim flexes too far, the glass cracks. Comment RING.",
    title: "How a Single Note Can Shatter a Wine Glass",
    description:
      "Tap a wine glass and it rings at its own natural pitch — the rim flexes into a slight oval and back, hundreds of times a second. A tone at a different pitch pushes the rim out of step, so it barely moves. A tone at exactly the natural pitch pushes it in time, so each push adds to the last and the wobble keeps growing (resonance) until the glass flexes too far and cracks. Real demonstrations need a very loud, steady tone tuned to that pitch. The wobble is slowed down and exaggerated here so you can see it; simplified model.\n\n#shorts #physics #resonance #sound #science",
    tags: ["wine glass resonance", "sound shatter glass", "natural frequency", "resonance physics", "shorts"],
    categoryId: "28",
  },
  {
    id: "newtons-cradle-one-ball-seed321",
    channel: "physics",
    niche: "newtons-cradle-one-ball",
    seed: 321,
    seconds: 27,
    hook: "WHY DOES ONLY ONE BALL FLY OUT?",
    narration:
      "Why does exactly one ball fly out when you drop one ball on a Newton's cradle? Watch the ball on the far end. The hit travels through the touching balls as a quick pulse. On the way out, both momentum and energy have to balance. Two balls at half speed would carry the same momentum, but only half the energy. So one ball leaves at the same speed, until friction and sound drain it. Comment CLACK.",
    title: "Why Only One Ball Flies Out of a Newton's Cradle",
    description:
      "Drop one ball on a Newton's cradle and exactly one ball flies off the far end. The hit passes through the touching balls as a fast pulse, and whatever leaves has to keep both momentum (m × v) and kinetic energy (½ m v²) the same. One ball at the same speed does both. Two balls at half speed would carry the same momentum (2m × v/2 = m × v) but only half the energy (2 × ½ m (v/2)² = ¼ m v²), so ideal elastic balls rule it out. Real cradles slowly lose swing to friction, air and the sound of each clack. Idealized model with perfectly elastic balls; the pulse is slowed down so you can see it.\n\n#shorts #physics #momentum #newtonscradle #science",
    tags: ["newton's cradle physics", "conservation of momentum", "elastic collision", "kinetic energy", "shorts"],
    categoryId: "28",
  },
  {
    id: "skater-spin-arms-seed320",
    channel: "physics",
    niche: "skater-spin-arms",
    seed: 320,
    seconds: 29,
    hook: "ARMS IN = FASTER SPIN?",
    narration:
      "Why does a spinning skater speed up just by pulling in their arms? Watch the arms, then watch how fast the spin gets. Out wide, the arms carry mass far from the spin axis. Pulled in, that mass sits close to the axis, so it resists turning much less. With nothing slowing the spin, angular momentum stays the same, so the turning speeds up. In this simple model, it spins about two and a half times faster. Comment SPIN.",
    title: "Why Skaters Spin Faster With Their Arms In",
    description:
      "A spinning skater speeds up just by pulling their arms in. Out wide, the arms carry mass far from the spin axis, so the moment of inertia (I) is large; pulled in to the chest, that mass sits close to the axis and I drops. With friction ignored, angular momentum L = I × ω stays the same, so the spin rate ω has to rise. In this simple model I drops to about 40%, so the spin goes from 1.0 to about 2.5 turns a second — and slows again when the arms go back out. The extra spin energy comes from the skater's muscles pulling the arms in. Simple model, real-time 3D simulation.\n\n#shorts #physics #angularmomentum #iceskating #science",
    tags: ["skater spin physics", "angular momentum", "moment of inertia", "conservation of angular momentum", "shorts"],
    categoryId: "28",
  },
  {
    id: "pendulum-mass-period-seed319",
    channel: "physics",
    niche: "pendulum-mass-period",
    seed: 319,
    seconds: 30,
    hook: "HEAVY OR LIGHT: WHICH IS FASTER?",
    narration:
      "Which swings faster, a heavy steel ball or a light plastic one on the same string? Watch both released together from the same angle. They stay in step, swing after swing. Gravity pulls harder on the heavy ball, but it is also harder to speed up, so the two effects cancel. Only the length matters: a one meter pendulum takes about two seconds to swing there and back. Make the string a quarter as long, and it swings twice as fast. Comment SWING.",
    title: "Heavy vs Light Pendulum: Which Swings Faster?",
    description:
      "A steel ball and a plastic ball of the same size — the steel one about 8× heavier — on the same 1 m string, released together. They stay in step. Gravity pulls about 8× harder on the steel ball, but it also takes about 8× more force to speed it up, so both get the same acceleration. For small swings the period is T = 2π√(L/g): about 2.0 s for 1 m, and about 1.0 s for 0.25 m — a quarter of the length swings twice as fast. Small-swing model, no air drag (at this angle the exact period is under 1% longer). Real-time 3D simulation.\n\n#shorts #physics #pendulum #gravity #science",
    tags: ["pendulum period", "heavy vs light pendulum", "does mass affect pendulum", "simple pendulum formula", "shorts"],
    categoryId: "28",
  },
  {
    id: "moon-jump-height-seed318",
    channel: "physics",
    niche: "moon-jump-height",
    seed: 318,
    seconds: 28,
    hook: "JUMP ON THE MOON?",
    narration:
      "How high could you jump on the Moon with the same legs? Watch the same push off on Earth and on the Moon. On Earth, a half meter jump is over in about two thirds of a second. The Moon pulls with only one sixth of the gravity, so the same takeoff speed lifts you six times higher. That is about three meters, and almost four seconds in the air. Real spacesuits are heavy, so astronauts jumped much lower. Comment MOON.",
    title: "How High Could You Jump on the Moon?",
    description:
      "The same jump on Earth and on the Moon, side by side in real time. A 0.5 m jump on Earth means a takeoff speed of about 3.1 m/s and about 0.64 s in the air. The Moon's surface gravity is 1.62 m/s² — about 1/6 of Earth's 9.81 (NASA). With the same takeoff speed, height scales with 1/g: about 3.0 m, and about 3.9 s in the air. Idealized: same takeoff speed, no spacesuit. Real Apollo suits and backpacks were heavy and stiff, so real lunar hops were much lower.\n\n#shorts #physics #moon #gravity #space",
    tags: ["jump on the moon", "moon gravity", "how high can you jump on the moon", "gravity comparison", "shorts"],
    categoryId: "28",
  },
  {
    id: "bucket-loop-water-seed317",
    channel: "physics",
    niche: "bucket-loop-water",
    seed: 317,
    seconds: 29,
    hook: "BUCKET UPSIDE DOWN?",
    narration:
      "What happens if you swing a bucket of water upside down over your head? Watch the water at the very top of the loop. Too slow, and gravity pulls the water down faster than the bucket can follow. Fast enough, and the bucket has to push the water down just to keep it turning. The minimum top speed is the square root of gravity times the radius. For an eighty centimeter swing, that is about one loop every two seconds. Comment SPLASH.",
    title: "Why Water Stays in an Upside-Down Bucket",
    description:
      "Swing a bucket of water in a vertical loop. At the top, the water needs a downward acceleration of v²/r to keep moving in a circle. If that's more than g, the bucket has to push the water down and it stays in; if you swing too slowly, gravity wins and the water falls out. The minimum top speed is v = √(g·r): for a 0.8 m swing that's about 2.8 m/s, roughly one loop every 1.8 seconds. Constant-speed model, real-time 3D simulation.\n\n#shorts #physics #centripetal #experiment #science",
    tags: ["bucket of water loop", "centripetal force", "vertical circle physics", "minimum speed", "shorts"],
    categoryId: "28",
  },
  {
    id: "braking-distance-squared-seed316",
    channel: "physics",
    niche: "braking-distance-squared",
    seed: 316,
    seconds: 28,
    hook: "2× SPEED = ? STOPPING",
    narration:
      "If you double your speed, how much farther does your car need to stop? Watch two identical cars brake hard on the same road. At thirty miles per hour, the brakes need about thirteen meters. At sixty, they need about fifty-two meters. Four times as far, not twice. Moving energy grows with speed squared, and the brakes must remove all of it. Add reaction time and the gap grows even more. Comment FOUR.",
    title: "Double Your Speed, 4× the Braking Distance",
    description:
      "Braking distance is d = v² ÷ (2μg). On a dry road (μ ≈ 0.7, assumed), 30 mph (13.4 m/s) needs about 13.1 m of braking, while 60 mph (26.8 m/s) needs about 52.4 m — four times as far, because kinetic energy grows with speed squared and the brakes must turn all of it into heat. Add a 1.5 s reaction time (about 20 m vs 40 m) and total stopping is roughly 33 m vs 93 m. Simplified 3D model, slowed down.\n\n#shorts #physics #driving #energy #science",
    tags: ["braking distance", "stopping distance", "double speed", "kinetic energy", "shorts"],
    categoryId: "28",
  },
  {
    id: "crash-equals-fall-seed315",
    channel: "physics",
    niche: "crash-equals-fall",
    seed: 315,
    seconds: 29,
    hook: "60 MPH INTO A WALL?",
    narration:
      "What happens when your car hits a wall at sixty miles per hour? Watch the same car fall from a building beside it. Speed squared, divided by twice gravity, gives the matching drop height. Sixty miles per hour equals a fall of about thirty-seven meters, roughly twelve stories. Double the speed and the height quadruples: one-twenty is like forty-eight stories. Seat belts and crumple zones are what let you walk away. Comment BELT.",
    title: "A 60 mph Crash Is a 12-Story Fall",
    description:
      "Hitting a wall at 60 mph means the same energy as falling from a height you can work out: h = v² ÷ 2g. 60 mph is 26.8 m/s, so h ≈ 36.7 m — roughly 12 stories at about 3 m each, a free fall of about 2.7 seconds. Energy grows with speed squared, so 120 mph matches about 147 m, roughly 48 stories. Seat belts and crumple zones spread that stop over more time and distance. Ignores air drag; simplified 3D model, not to scale.\n\n#shorts #physics #carsafety #energy #science",
    tags: ["60 mph crash", "crash vs fall", "kinetic energy", "seat belt physics", "shorts"],
    categoryId: "28",
  },
  {
    // "What Happens If…" Batch 3 (2026-12-10) — Clear Mechanics 3D stok takviyesi
    id: "explainer-elevator-cables-snap",
    channel: "explainer",
    episode: "elevator-cables-snap",
    title: "What Happens If Elevator Cables Snap?",
    description:
      "Elevators hang from several steel hoist cables, and each one is sized to hold the car on its own. If the car still overspeeds, an overspeed governor at the top trips, yanks the safety linkage, and steel wedges ride up into the guide rails to clamp the car to a stop. Elisha Otis publicly demonstrated the safety brake in the 1850s.\n\nSimplified educational model.\n\n#shorts #elevator #engineering #howitworks #safety",
    tags: ["elevator cable snaps", "elevator safety brake", "overspeed governor", "how it works", "shorts"],
    categoryId: "27",
  },
  {
    // "What Happens If…" Batch 3 (2026-12-10) — Clear Mechanics 3D stok takviyesi
    id: "explainer-plane-both-engines-out",
    channel: "explainer",
    episode: "plane-both-engines-out",
    title: "What If a Plane Loses Both Engines?",
    description:
      "An airliner with no engines doesn't fall — it glides, trading altitude for speed at roughly 15:1 or better. From 35,000 ft that's about 100 miles. A small ram air turbine drops into the airstream to keep essential controls powered. Real case: in 2001 an airliner glided about 75 miles to a safe landing in the Azores. Distances compressed in this simplified 3D model.\n\n#shorts #aviation #airplane #engineering #howitworks",
    tags: ["plane loses both engines", "glide ratio", "ram air turbine", "aviation", "shorts"],
    categoryId: "27",
  },
  {
    // "What Happens If…" Batch 3 (2026-12-10) — Clear Mechanics 3D stok takviyesi
    id: "explainer-gas-in-diesel",
    channel: "explainer",
    episode: "gas-in-diesel",
    title: "What Happens If You Put Gas in a Diesel?",
    description:
      "In a modern diesel, the fuel also lubricates the high-pressure pump. Gasoline is thin and dry, so the pump's plunger and barrel start grinding and shedding tiny metal flakes — and those flakes travel on to the rail and injectors. If you notice at the pump, don't start the engine; have the tank drained.\n\nSimplified educational model.\n\n#shorts #diesel #cars #mechanic #engineering",
    tags: ["gas in diesel", "wrong fuel", "diesel fuel pump", "car engine", "shorts"],
    categoryId: "27",
  },
  {
    // Stok (2026-12-13) — Clear Mechanics 3D
    id: "explainer-lightning-hits-plane",
    channel: "explainer",
    episode: "lightning-hits-plane",
    title: "What Happens When Lightning Hits a Plane?",
    description:
      "On average an airliner is struck by lightning about once a year. The bolt usually attaches at an extremity like the nose, the current flows along the conductive skin, and it exits from another tip such as the tail or a wingtip. The skin acts like a Faraday cage, so the current stays outside the cabin, and fuel systems are designed to block sparks. Passengers may see a flash and hear a bang. Schematic 3D model, not to scale.\n\n#shorts #aviation #lightning #engineering #howitworks",
    tags: ["lightning hits plane", "faraday cage", "airplane lightning strike", "aviation", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-brake-pedal-hydraulics",
    channel: "explainer",
    episode: "brake-pedal-hydraulics",
    title: "How Your Foot Stops a 2-Ton Car",
    description:
      "Press the brake and your push gets multiplied twice. The pedal is a lever (about 4:1 in this example), so 100 N from your foot becomes about 400 N on the pushrod. That drives a small master-cylinder piston into brake fluid, which barely compresses, so the same pressure reaches every caliper (Pascal's principle). The caliper piston is much bigger — about 7.3× the area here — so the force on the pads is about 2,900 N. Friction between the pads and the spinning disc is what slows it; the car's motion energy ends up as heat in the brakes. Example sizes; real cars also add a power booster, and ABS (anti-lock braking) can pulse this pressure many times a second so the wheels don't lock. Simplified educational model.\n\n#shorts #brakes #cars #engineering #howitworks",
    tags: ["how brakes work", "brake hydraulics", "pascal's principle", "disc brakes", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-tire-blowout-70mph",
    channel: "explainer",
    episode: "tire-blowout-70mph",
    title: "Front Tire Blowout at 70 mph: What to Do",
    description:
      "When a front tire blows out at highway speed, the flat tire suddenly has far more drag than the others, so it slows its corner and pulls the car toward that side. Slamming the brakes shifts weight forward and can make you lose control. Standard safety advice (NHTSA tire safety, tire makers): hold the wheel firmly, keep the car straight, ease off the gas, let it slow down, then pull over safely. Simplified educational model, not to scale.\n\n#shorts #driving #carsafety #tires #howitworks",
    tags: ["tire blowout", "what to do tire blowout", "driving safety", "car safety", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-bird-hits-jet-engine",
    channel: "explainer",
    episode: "bird-hits-jet-engine",
    title: "What Happens When a Bird Hits a Jet Engine?",
    description:
      "A big jet engine's fan spins thousands of times a minute at takeoff, so a bird hits the blades very hard. That's why engines must pass bird-ingestion tests before they can fly: real (dead) birds are launched into a running engine at takeoff power. For the large-bird test the engine must not catch fire or burst, and broken pieces must stay inside the case (FAA rule 14 CFR 33.76). Most reported strikes do little or no damage, and pilots train for an engine failure on takeoff. Fan shown slowed down; simplified educational model.\n\n#shorts #aviation #jetengine #engineering #howitworks",
    tags: ["bird strike", "jet engine bird", "bird ingestion test", "aviation safety", "shorts"],
    categoryId: "27",
  },  {
    id: "explainer-abs-brakes",
    channel: "explainer",
    episode: "abs-brakes",
    title: "What ABS Does When You Slam the Brakes",
    description:
      "Slam the brakes on a wet road and a wheel can lock. A locked, skidding tire has very little side grip, so turning the steering wheel does almost nothing. Anti-lock brakes (ABS) watch each wheel with a speed sensor reading a toothed ring on the hub. When a wheel suddenly slows much faster than the car — about to lock — valves in the ABS unit release, hold and reapply that wheel's brake pressure, many times a second. The wheel keeps rolling near its best grip, so you can still steer. NHTSA notes ABS is mainly about steering control; on loose gravel or fresh snow it can even take longer to stop. Viewer request. Pulses shown slowed down; simplified educational model.\n\n#shorts #cars #brakes #abs #howitworks",
    tags: ["how abs works", "anti lock brakes", "abs brakes explained", "car safety", "shorts"],
    categoryId: "27",
  },  {
    id: "explainer-turbocharger",
    channel: "explainer",
    episode: "turbocharger",
    title: "How a Turbo Gives a Small Engine Big Power",
    description:
      "A turbocharger reuses the engine's own exhaust. Hot exhaust gas flows through the turbine housing and spins the turbine wheel — tens of thousands of times a minute. A shaft connects it to the compressor wheel on the intake side, which squeezes extra air into the cylinders (boost). More air in each cylinder lets the engine burn more fuel, so each stroke makes more power, and a smaller engine can do the work of a bigger one. A wastegate valve lets some exhaust bypass the turbine so boost can't climb too high. Intercooler, oil feed and bearings not shown; wheels shown slowed down. Simplified educational model.\n\n#shorts #cars #turbo #engineering #howitworks",
    tags: ["how a turbo works", "turbocharger explained", "what is boost", "wastegate", "shorts"],
    categoryId: "27",
  },  {
    id: "explainer-escalator-steps",
    channel: "explainer",
    episode: "escalator-steps",
    title: "How Escalator Stairs Turn Into a Flat Floor",
    description:
      "Every escalator step is a rigid wedge — a tread and a riser — riding on two pairs of wheels. The front wheels run on one track and are pulled along by the step chain; the back wheels run on a second track. Together the two tracks keep every tread level the whole way. On the slope, each step's front wheels sit higher than the one before, so the treads form stairs. At the top and bottom the track levels out, the steps line up into a flat floor and slide under the comb plate, then flip over and ride back underneath. Scaled down; chain, motor and handrail drive not shown. Simplified educational model.\n\n#shorts #escalator #engineering #howitworks #mechanism",
    tags: ["how escalators work", "escalator steps flatten", "escalator mechanism", "engineering explained", "shorts"],
    categoryId: "27",
  },  {
    id: "explainer-refrigerator-heat",
    channel: "explainer",
    episode: "refrigerator-heat",
    title: "How a Fridge Moves Heat Out of the Box",
    description:
      "A fridge doesn't make cold — it moves heat out. A refrigerant runs around a closed loop. Inside the cabinet, low-pressure liquid boils in the evaporator coil, and boiling soaks up heat from the food. The compressor squeezes that vapor to high pressure, which makes it hotter than the room. In the condenser coil on the back, it gives that heat to the room and turns back into a liquid. A narrow expansion valve drops the pressure, the liquid chills again, and the loop repeats. Layout unfolded side by side; fans and thermostat not shown. Simplified educational model.\n\n#shorts #refrigerator #engineering #howitworks #heatpump",
    tags: ["how a refrigerator works", "refrigeration cycle", "compressor and condenser", "engineering explained", "shorts"],
    categoryId: "27",
  },  {
    id: "explainer-zipper-teeth-lock",
    channel: "explainer",
    episode: "zipper-teeth-lock",
    title: "How a Zipper Locks Its Teeth in One Pull",
    description:
      "Every zipper tooth has a small bump on top and a matching hollow underneath, and the two rows are offset by half a tooth. Inside the slider, a Y-shaped channel squeezes the two rows together at an angle, so each tooth's bump nests into the hollow of the tooth across from it and the rows lock into one chain. Pull the slider down and a wedge at its top pries the teeth apart again. Scaled up and schematic; the slider's front is shown as see-through. Simplified educational model.\n\n#shorts #zipper #engineering #howitworks #mechanism",
    tags: ["how a zipper works", "zipper teeth", "zipper slider", "engineering explained", "shorts"],
    categoryId: "27",
  },  {
    id: "explainer-smoke-alarm-photo",
    channel: "explainer",
    episode: "smoke-alarm-photo",
    title: "How a Smoke Alarm Actually Sees Smoke",
    description:
      "Under the cover of a photoelectric smoke alarm is a dark chamber walled in by a maze of vanes that lets smoke in but keeps room light out. A small LED shines a beam straight across; the light sensor sits off to the side, so in clean air it sees almost nothing. When smoke drifts in, the particles scatter some of that light sideways onto the sensor, and once the signal passes a set limit the horn sounds. Many alarms use a different method instead — a tiny ionization chamber — which isn't shown here. Enlarged and schematic. Simplified educational model.\n\n#shorts #smokealarm #engineering #howitworks #safety",
    tags: ["how a smoke alarm works", "photoelectric smoke detector", "smoke detector sensor", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-hard-drive-head",
    channel: "explainer",
    episode: "hard-drive-head",
    title: "How a Hard Drive Reads Data From a Spinning Disc",
    description:
      "Inside a hard drive, a mirror-smooth platter spins at a fixed speed — commonly 5,400 or 7,200 rpm. The spinning surface drags a thin layer of air along, and the read/write head rides on that air cushion just a few nanometers above the disc without touching it. An arm swings the head across to the right ring of data, called a track. Each tiny patch on the track is magnetized one way or the other, and the head senses those directions so the electronics can turn them into 1s and 0s; writing uses the same head to flip the patches. Real drives read the changes between patches and use heavy error-correcting codes. One platter shown; motor, voice-coil actuator and electronics not shown; gap enlarged, motion slowed, not to scale. Simplified educational model.\n\n#shorts #harddrive #engineering #howitworks #computers",
    tags: ["how a hard drive works", "hard drive read head", "hdd platter", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-dishwasher-spray-arm",
    channel: "explainer",
    episode: "dishwasher-spray-arm",
    title: "Why a Dishwasher Spray Arm Spins Without a Motor",
    description:
      "In most dishwashers the spray arm has no motor of its own. The pump pushes water up through the hub into the hollow arm, and some of its holes are angled to the side. Each jet pushes water one way, so the water pushes the arm the opposite way (Newton's third law — like a balloon letting out its air). The holes on the two ends point in opposite directions, so both pushes turn the arm the same way around: it spins and sweeps the spray across the dishes, just like a rotating lawn sprinkler. Pump, heater and upper spray arm not shown; jets simplified, not to scale. Simplified educational model.\n\n#shorts #dishwasher #engineering #howitworks #physics",
    tags: ["how a dishwasher works", "dishwasher spray arm", "newton's third law", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-toilet-siphon-flush",
    channel: "explainer",
    episode: "toilet-siphon-flush",
    title: "How a Toilet Flush Actually Pulls the Water Down",
    description:
      "Behind the bowl, cast into the toilet itself, is an S-shaped pipe called the trapway. At rest the bowl water sits level with the top of its bend — that standing water is the seal that keeps sewer smells out. Press the handle and the tank (1.6 gallons or less in the US) dumps into the bowl in a few seconds. The water spills over the bend and fills the whole pipe, and a completely full pipe acts as a siphon, pulling the bowl empty until air gets in and breaks it with that familiar gurgle. Then fresh water refills the tank and tops the bowl back up to the bend. Fill valve, handle linkage and refill tube not shown; cutaway and simplified. Simplified educational model.\n\n#shorts #toilet #plumbing #engineering #howitworks",
    tags: ["how a toilet flush works", "toilet siphon", "toilet trapway", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-car-thermostat-wax",
    channel: "explainer",
    episode: "car-thermostat-wax",
    title: "How a Car Thermostat Opens With Melting Wax",
    description:
      "Between your engine and the radiator sits a small valve with no electronics in it. While the coolant is cold, a spring holds the valve shut, so coolant stays in the engine and it warms up quickly. Inside a sealed brass cup is a wax pellet; near its rated temperature — commonly around 90 °C (195 °F) — the wax melts and expands strongly. A pin from a fixed frame dips into the cup, so the swelling wax pushes the cup and the valve away from the seat, and coolant flows to the radiator. When the coolant cools, the wax shrinks and the spring closes the valve again. Water pump, radiator, bypass passage and housing not shown; cutaway and simplified. Simplified educational model.\n\n#shorts #cars #thermostat #engineering #howitworks",
    tags: ["how a car thermostat works", "wax pellet thermostat", "engine cooling system", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-thermos-vacuum-flask",
    channel: "explainer",
    episode: "thermos-vacuum-flask",
    title: "How a Thermos Keeps Coffee Hot With No Heater",
    description:
      "Heat escapes from a hot drink in two main ways: passed from molecule to molecule (conduction and convection) and glowing away as infrared (radiation). A thermos has two walls with the air pumped out of the gap between them, so there's almost nothing left to carry heat across. The walls facing that vacuum are shiny, so most of the infrared bounces back in instead of being absorbed. What's left is the lid and the neck, where heat still slowly escapes — which is why a thermos cools over many hours instead of minutes. The same trick keeps cold drinks cold. Cutaway; molecules and waves enlarged and simplified. Simplified educational model.\n\n#shorts #thermos #heat #engineering #howitworks",
    tags: ["how a thermos works", "vacuum flask", "vacuum insulation", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-bike-freewheel-click",
    channel: "explainer",
    episode: "bike-freewheel-click",
    title: "Why Your Bike Clicks When You Stop Pedaling",
    description:
      "Inside the rear hub, the gear is joined to a ring of sloped ratchet teeth, and the hub that turns the wheel carries small spring-loaded pawls. When you pedal, the steep face of each tooth catches a pawl and the gear drives the wheel. When you stop pedaling, the wheel keeps spinning but the gear stops — so the pawls slide up each sloped tooth, and at the edge their springs snap them back down. Each snap is a click. It's a one-way ratchet: it drives forward and lets you coast without the pedals turning. Layouts vary (some hubs put the pawls on the gear side, others use toothed rings instead of pawls). Cutaway with 24 teeth and 3 pawls. Simplified educational model.\n\n#shorts #bicycle #freewheel #engineering #howitworks",
    tags: ["why does my bike click", "freewheel ratchet", "bike hub pawls", "how a freehub works", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-ballpoint-pen-ball",
    channel: "explainer",
    episode: "ballpoint-pen-ball",
    title: "How a Ballpoint Pen Writes Without Leaking",
    description:
      "The tip of a ballpoint pen holds a tiny hard ball — typically about 0.5 to 1 mm across — in a socket whose lip is narrower than the ball, so it can spin but can't fall out. The top of the ball touches thick, oil-based ink fed down from the refill. As you write, the ball rolls like a paint roller: it carries a thin coat of ink around and presses it onto the paper. When you stop, the ball just sits in its socket and the thick ink doesn't run out on its own. A small vent lets air in behind the ink as it's used up. Pen shown upright for clarity (you normally hold it tilted); cutaway with the ball enlarged. Simplified educational model.\n\n#shorts #ballpointpen #howitworks #engineering #everydayscience",
    tags: ["how does a ballpoint pen work", "ballpoint pen tip", "pen ball socket", "everyday engineering", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-scissor-jack-lift",
    channel: "explainer",
    episode: "scissor-jack-lift",
    title: "How a Little Scissor Jack Lifts a Whole Car",
    description:
      "A scissor jack is a diamond of four arms with a long threaded screw running across the middle, between the two side corners. Turn the crank and the screw pulls those side corners together — and a narrower diamond is a taller one, so the top corner pushes the car up. The trick is the trade: each turn your hand travels around a circle of roughly a meter, while the car rises only a few millimeters (about 3 mm in this illustration; it depends on the screw and the arm angle). Ideally that multiplies your push about 300 times; in reality friction in the screw eats a big share. Crank turns sped up; car shown as a simplified sill. Simplified educational model.\n\n#shorts #carjack #mechanicaladvantage #engineering #howitworks",
    tags: ["how a scissor jack works", "car jack mechanism", "mechanical advantage", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-stove-piezo-click",
    channel: "explainer",
    episode: "stove-piezo-click",
    title: "How One Click Lights a Gas Stove",
    description:
      "Inside a piezo igniter, pushing the knob drives a plunger that squeezes a spring against a small hammer held by a latch. At the end of the stroke the latch lets go and the spring slams the hammer into a piezoelectric crystal. Squeezing that crystal suddenly pushes its charges apart and makes thousands of volts for a brief moment. A wire carries it to a metal tip next to the burner, and a spark jumps the small gap to the burner cap — lighting the gas flowing out. No battery needed. Many modern stoves use an electronic spark module instead, which is why they keep clicking. Gas valve not shown; parts and gap enlarged, not to scale. Simplified educational model.\n\n#shorts #gasstove #piezoelectric #engineering #howitworks",
    tags: ["how a stove igniter works", "piezo igniter", "piezoelectric effect", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-spray-bottle-pump",
    channel: "explainer",
    episode: "spray-bottle-pump",
    title: "How a Spray Bottle Turns Water Into Mist",
    description:
      "A trigger spray bottle has a tiny pump in its head: a piston in a small chamber, a spring, and two one-way valves. Squeeze the trigger and the piston pushes in; the pressure opens the outlet valve and forces liquid through a tiny nozzle hole, where the fast jet breaks up into droplets. Let go and the spring pushes the piston back out; the pressure drops, the outlet valve shuts, and the inlet valve opens to pull fresh liquid up the dip tube. Every squeeze repeats the cycle, and the valves keep the flow going one way. Real nozzles add a small swirl chamber to make a finer mist, and a vent lets air into the bottle to replace the liquid — neither is shown. Cross-section, not to scale. Simplified educational model.\n\n#shorts #spraybottle #pump #engineering #howitworks",
    tags: ["how a spray bottle works", "trigger sprayer mechanism", "one way valve", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-rain-sensor-wipers",
    channel: "explainer",
    episode: "rain-sensor-wipers",
    title: "How Your Car Knows It's Raining",
    description:
      "Behind the rear-view mirror, a rain sensor shines invisible infrared light into the windshield at a steep angle — about 50° in this illustration. Glass bends light more than air, so on dry glass any ray steeper than about 42° is trapped and reflects off the outer surface straight back to a light sensor. Water is much closer to glass, so where a raindrop sits the trapping angle rises to about 62° and part of the beam escapes into the drop. Less light comes back, and the controller switches the wipers on — faster when more rain keeps the signal low. Glass thickness and drops enlarged, glass shown flat, infrared drawn in red. Simplified educational model.\n\n#shorts #rainsensor #cars #engineering #howitworks",
    tags: ["how rain sensing wipers work", "car rain sensor", "total internal reflection", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-car-alternator",
    channel: "explainer",
    episode: "car-alternator",
    title: "How Your Car Charges Its Own Battery",
    description:
      "The alternator is driven by the engine's belt. Inside, the rotor is an electromagnet (fed a small current through brushes) spinning inside a ring of copper coils called the stator. Each time a north and then a south pole sweeps past a coil, the current in that coil pushes one way and then the other — alternating current, in three sets of coils (three phases). A bridge of six diodes acts like one-way valves: at every instant the most positive phase feeds the output and the most negative returns to ground, so what leaves the alternator flows one way (DC). A voltage regulator raises or lowers the rotor's magnet strength so the system stays near 14 volts (typically about 13.5–14.5 V) whether the engine idles or revs. That current runs the car's electrics and recharges the battery. Rotation slowed down; 4 poles shown (real rotors have more); housing, fan, brushes and regulator electronics not shown; scope traces show shape only. Simplified educational model.\n\n#shorts #alternator #cars #engineering #howitworks",
    tags: ["how an alternator works", "car alternator", "car battery charging", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-bike-derailleur",
    channel: "explainer",
    episode: "bike-derailleur",
    title: "How a Bike Shifts Gears With One Cable",
    description:
      "The rear derailleur hangs under a stack of sprockets (the cassette). A spring inside its parallelogram always pushes the cage toward the smallest sprocket; the shift cable pulls it the other way. Click the shifter and the cable pulls the cage inboard toward a bigger sprocket. The cage steers the chain sideways, and as you pedal, the chain climbs onto the next sprocket's teeth. Click the other way, the cable lets go, and the spring pushes the cage back down to smaller sprockets. A bigger rear sprocket is a lower gear: each pedal turn moves the wheel less, so pedaling is easier. This shows the common layout; some derailleurs work the other way round. Frame, wheel, front chainring and shifter not shown; parallelogram and spring simplified. Simplified educational model.\n\n#shorts #bike #cycling #engineering #howitworks",
    tags: ["how a derailleur works", "bike gears explained", "how bike shifting works", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-parking-sensor-echo",
    channel: "explainer",
    episode: "parking-sensor-echo",
    title: "How Parking Sensors Know How Close You Are",
    description:
      "Small round sensors in the bumper are ultrasonic transducers. They send out short bursts of sound at around 40 kHz — far too high for people to hear — and listen for the echo bouncing back off whatever is behind the car. Sound travels about 343 meters per second in air, so the controller turns the echo delay into distance: distance = speed of sound × delay ÷ 2. At 1.2 m the round trip takes about 7 milliseconds; at 0.3 m, under 2 milliseconds. The shorter the delay, the faster the beeps, until a solid tone tells you to stop (the exact steps vary by car). Sound shown slowed down enormously; one sensor shown; controller and wiring not shown. Simplified educational model.\n\n#shorts #cars #parkingsensor #engineering #howitworks",
    tags: ["how parking sensors work", "ultrasonic parking sensor", "echo distance", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-fuel-gauge-float",
    channel: "explainer",
    episode: "fuel-gauge-float",
    title: "How Your Fuel Gauge Knows What's Left in the Tank",
    description:
      "Inside the fuel tank sits a sending unit: a hollow float on a hinged arm that rides the surface of the fuel. The arm's pivot slides a contact along a resistor strip, so the electrical resistance changes with the fuel level. In one common example scale it reads about 10 ohms full and about 73 ohms empty (other cars use different ranges). The gauge, or the car's computer, reads that resistance and moves the needle, usually damped so sloshing fuel doesn't make it jump. When the float sinks low enough, the low-fuel light comes on. Tank and parts simplified, not to scale; pump and fuel lines not shown. Simplified educational model.\n\n#shorts #cars #fuelgauge #engineering #howitworks",
    tags: ["how a fuel gauge works", "fuel sending unit", "fuel float", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-garage-door-spring",
    channel: "explainer",
    episode: "garage-door-spring",
    title: "Why a Heavy Garage Door Lifts So Easily",
    description:
      "A garage door can weigh 150 pounds or more (this example uses 150 lb; real doors vary). The trick is the torsion spring on the bar above the door. When the door is closed, the spring is twisted tight and stores energy. Cables run from the bottom corners of the door to drums on that bar. As the door opens, the spring unwinds, turning the drums and reeling in the cables. As more panels roll onto the horizontal tracks, less weight hangs on the cables, and the unwinding spring gives less help at the same time, so the door stays nearly balanced the whole way. On a well-adjusted door you only supply the small difference. Broken spring? Don't touch it; the stored energy is dangerous, so call a pro. Opener and hardware simplified; not to scale. Simplified educational model.\n\n#shorts #garage #engineering #howitworks #springs",
    tags: ["how a garage door spring works", "torsion spring", "garage door explained", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-nail-clipper-levers",
    channel: "explainer",
    episode: "nail-clipper-levers",
    title: "Nail Clippers Are Two Levers in One",
    description:
      "Nail clippers are a compound lever: two levers working in series. The top handle pivots near the front, so your thumb pushes far from the pivot while the pin sits very close to it. In this example the thumb is 7 times farther from the pivot than the pin, so the pin gets about 7 times your push. The pin pulls the two spring-steel jaw arms together; they form a second lever, hinged at the back, that passes most of that force (about 0.8 times in this example) to the cutting edges. Overall: an example 20 N squeeze becomes roughly 110 N at the edges. Ideal levers; friction and the arms' spring stiffness are ignored, and jaw motion is exaggerated so you can see it. Example dimensions; not to scale. Simplified educational model.\n\n#shorts #engineering #levers #howitworks #physics",
    tags: ["how nail clippers work", "compound lever", "lever mechanical advantage", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-tire-pressure-sensor",
    channel: "explainer",
    episode: "tire-pressure-sensor",
    title: "What Turns On the Low Tire Pressure Light?",
    description:
      "Most modern cars use direct tire-pressure monitoring. Inside each wheel, usually on the back of the valve stem, sits a small battery-powered sensor that measures the air pressure in the tire. Every so often it radios the reading to a receiver in the car (315 MHz is common in the US). In the US, the system has to warn you when a tire is about 25% below its recommended cold pressure: for an example 35 psi tire, the light comes on around 26 psi. When it does, check and adjust the pressure while the tires are cold. Tire cutaway simplified; leak and radio timing sped up; reporting interval and battery life vary by sensor. Simplified educational model.\n\n#shorts #cars #tirepressure #engineering #howitworks",
    tags: ["how tire pressure sensors work", "tpms explained", "tire pressure warning light", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-inkjet-printer-drops",
    channel: "explainer",
    episode: "inkjet-printer-drops",
    title: "How an Inkjet Printer Fires Ink Drops",
    description:
      "In a thermal inkjet print head, every nozzle sits under a tiny chamber of ink with a thin heater inside. A pulse of current heats it for a few millionths of a second, flash-boiling a thin layer of ink into a vapor bubble. The growing bubble pushes a drop out of the nozzle, just a few picoliters (trillionths of a liter). Then the bubble collapses, fresh ink flows back in, and the nozzle is ready to fire again, thousands of times per second. Rows of nozzles sweep across the page, and thousands of these dots make every letter. Some printers use piezo crystals instead of heaters (not shown). One nozzle shown hugely enlarged and slowed; head and dot grid simplified. Simplified educational model.\n\n#shorts #printer #engineering #howitworks #tech",
    tags: ["how inkjet printers work", "thermal inkjet", "how printers print", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-bike-hub-dynamo",
    channel: "explainer",
    episode: "bike-hub-dynamo",
    title: "How a Bike Lights Up With No Batteries",
    description:
      "A hub dynamo is a small generator built into a bicycle's front hub. Inside, a ring of permanent magnets with alternating north and south poles turns with the wheel around a coil of wire that stays fixed to the axle. Every passing pole flips the magnetic field through the coil, and that changing field pushes current back and forth (alternating current, Faraday's law). Ride faster and the field flips faster, up to the dynamo's rated output; many hub dynamos are rated 6 volts, 3 watts. Simplified: 8 poles shown (real hubs have more), claw poles drawn as a plain ring, lamp electronics not shown, rotation slowed. Simplified educational model.\n\n#shorts #bicycle #generator #engineering #howitworks",
    tags: ["how a hub dynamo works", "bike dynamo light", "electromagnetic induction", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-sonic-toothbrush",
    channel: "explainer",
    episode: "sonic-toothbrush",
    title: "Why an Electric Toothbrush Hums",
    description:
      "A sonic electric toothbrush hums because its head is shaking hundreds of times a second. Inside the handle, a rechargeable battery powers a small circuit that keeps flipping the current in an electromagnet coil. That alternating push and pull rocks a magnet fixed to the drive shaft from side to side, and the brush head sweeps a tiny arc. Many sonic brushes do this about 250 times per second, far too fast to see. Simplified internals; head motion slowed and exaggerated; no brand implied. Simplified educational model.\n\n#shorts #toothbrush #engineering #howitworks #tech",
    tags: ["how a sonic toothbrush works", "electric toothbrush inside", "electromagnet explained", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-electric-power-steering",
    channel: "explainer",
    episode: "electric-power-steering",
    title: "Why Your Steering Wheel Feels So Light",
    description:
      "Most new cars use electric power steering. Inside the steering column, a torque sensor (a thin torsion bar whose twist is measured) reads how hard you're turning the wheel. A control unit combines that with your speed and tells an electric motor how much to help; the motor adds force through a worm gear on the column. You get lots of help when parking and less at highway speed, and the motor only uses power while you steer. Simplified column-type system; rack-mounted versions, electronics and wiring not shown; assist shown qualitatively. Simplified educational model.\n\n#shorts #cars #steering #engineering #howitworks",
    tags: ["how electric power steering works", "eps torque sensor", "power steering explained", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-kettle-auto-off",
    channel: "explainer",
    episode: "kettle-auto-off",
    title: "How Your Kettle Knows the Water Is Boiling",
    description:
      "An electric kettle switches itself off the moment the water boils, with no electronics. A heating element at the bottom brings the water to a boil. Steam then rushes down a small tube to a disc near the switch. That disc is bimetallic: two metals bonded together that expand by different amounts when heated, so the disc bends. At the right temperature it suddenly snaps through to the opposite shape, pushing a rod that opens the switch contacts and cuts the power. Simplified cutaway; the separate dry-boil cutout and wiring are not shown; disc travel exaggerated; no brand implied. Simplified educational model.\n\n#shorts #kettle #kitchen #engineering #howitworks",
    tags: ["how does a kettle switch off", "bimetal disc", "electric kettle explained", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-pressure-cooker",
    channel: "explainer",
    episode: "pressure-cooker",
    title: "Why a Pressure Cooker Cooks So Much Faster",
    description:
      "A pressure cooker cooks faster because it makes water hotter. The lid locks and a rubber gasket seals the steam inside, so as steam builds up the pressure rises, to about 15 psi above normal air pressure in a typical stovetop cooker, roughly twice atmospheric. At that pressure water boils at about 120 \u00b0C instead of 100 \u00b0C. A weighted valve on the lid lifts to let extra steam out and hold the pressure steady. Hotter water speeds up cooking. Simplified cutaway; the separate safety valve is not shown; not to scale; no brand implied. Simplified educational model.\n\n#shorts #pressurecooker #kitchen #engineering #howitworks",
    tags: ["how does a pressure cooker work", "boiling point pressure", "pressure cooker explained", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-drone-stays-level",
    channel: "explainer",
    episode: "drone-stays-level",
    title: "How a Drone Hovers With No Wings",
    description:
      "A quadcopter drone has no wings and no tail, yet it can hang still in the air. Two of its propellers spin clockwise and two counterclockwise, so their twisting forces cancel and the body doesn't spin. A motion sensor (gyro and accelerometer) feels every tilt, hundreds of times a second, and the flight controller changes each motor's speed: when a gust tips the drone, the motors on the low side speed up and push it level. To turn, it speeds up one diagonal pair and slows the other, and the leftover twist turns the body the other way. Thrust arrows qualitative; tilt exaggerated; battery, GPS and radio not shown; no brand implied. Simplified educational model.\n\n#shorts #drone #quadcopter #engineering #howitworks",
    tags: ["how does a drone stay level", "quadcopter explained", "how drones fly", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-garage-door-safety-beam",
    channel: "explainer",
    episode: "garage-door-safety-beam",
    title: "How a Garage Door Knows Something Is in the Way",
    description:
      "Roll a ball under a closing garage door and it stops and goes back up. Near the floor, usually about 15 cm (6 inches) up, two small photo-eye sensors face each other across the opening. One shines an invisible infrared beam; the other watches for it. If anything blocks the beam while the door is closing, the signal stops, and the opener stops the motor and runs the door back up. In the US, openers have required this kind of entrapment protection since 1993. The beam is drawn red here; the opener's separate force-sensing reverse is not shown; no brand implied. Simplified educational model.\n\n#shorts #garagedoor #sensors #engineering #howitworks",
    tags: ["garage door safety sensor", "photo eye sensor", "how garage door sensors work", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-speaker-cone",
    channel: "explainer",
    episode: "speaker-cone",
    title: "How a Speaker Turns Electricity Into Sound",
    description:
      "A speaker turns electricity into sound, but what actually moves? Behind the cone sits a strong permanent magnet with a narrow gap. A coil of copper wire, glued to the back of the cone, sits in that gap. The music signal is a current that flips back and forth, so the coil is pushed out and pulled in, and the cone moves with it. The cone shoves the air in waves of squeezed and stretched air: that's sound. A 440 Hz note is 440 pushes a second; human hearing covers roughly 20 to 20,000 Hz. Cutaway view; motion hugely slowed and enlarged; spider and frame not shown; no brand implied. Simplified educational model.\n\n#shorts #speaker #sound #engineering #howitworks",
    tags: ["how does a speaker work", "speaker cone explained", "voice coil magnet", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-camera-autofocus",
    channel: "explainer",
    episode: "camera-autofocus",
    title: "How Your Camera Focuses in 1 Instant Move",
    description:
      "How does your camera know which way to move the lens to snap into focus? Phase-detection autofocus compares two beams of light entering opposite sides of the lens. When the lens is out of focus, those two beams land separated on the sensor. The size and direction of that gap tell the focus motor both which way and how far to slide the lens in one move until both beams merge into a single sharp point. Microlenses, mirror/prism, and contrast-detect fallback not shown; no brand implied. Simplified educational model.\n\n#shorts #camera #autofocus #optics #howitworks",
    tags: ["how camera autofocus works", "phase detection autofocus", "camera lens optics", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-stapler-bends-staple",
    channel: "explainer",
    episode: "stapler-bends-staple",
    title: "How a Stapler Bends Wire Cleanly Every Time",
    description:
      "How does a stapler bend a straight piece of wire without crushing the paper? Pressing down drives a flat steel blade that punches one U-shaped staple straight through the sheets. Directly underneath sits a steel anvil with two curved grooves that force both legs to fold inward and clinch tight. Most desktop staplers also have a rotatable anvil plate: flip it around to expose outward-curving grooves for temporary pinning. Magazine spring and outer housing not shown; no brand implied. Simplified educational model.\n\n#shorts #stapler #mechanism #engineering #howitworks",
    tags: ["how does a stapler work", "stapler anvil trick", "mechanical design", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-fridge-ice-maker",
    channel: "explainer",
    episode: "fridge-ice-maker",
    title: "Why Your Freezer Melts Ice to Drop Cubes",
    description:
      "How does a freezer ice maker get solidly frozen cubes out of a metal tray without breaking them? A timed water valve fills the curved aluminum mold and waits until a thermostat confirms it is frozen solid. Next, a small heater underneath briefly warms the tray just enough to melt a razor-thin film of water so the cubes unstick. Finally, a motorized rake sweeps the loosened cubes up and drops them into the bin. Feeler arm and water valve not shown; no brand implied. Simplified educational model.\n\n#shorts #icemaker #freezer #engineering #howitworks",
    tags: ["how does an ice maker work", "freezer ice maker cycle", "appliance mechanism", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-cruise-control-loop",
    channel: "explainer",
    episode: "cruise-control-loop",
    title: "How Cruise Control Holds Your Speed Uphill",
    description:
      "How does cruise control hold your exact speed when the road climbs a steep hill? A wheel or transmission speed sensor continuously compares your real speed against your target speed (65 mph in this example). When a hill slows the car to 63 mph, the controller spots that −2 mph error and commands the electronic throttle butterfly valve to open wider, feeding more power until speed locks back on target. Adaptive radar and braking intervention not shown; no brand implied. Simplified educational model.\n\n#shorts #cruisecontrol #cars #engineering #howitworks",
    tags: ["how does cruise control work", "throttle feedback loop", "car engineering", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-vending-coin-validator",
    channel: "explainer",
    episode: "vending-coin-validator",
    title: "How a Vending Machine Catches Fake Coins",
    description:
      "How does a vending machine reject a metal slug in under half a second? As a coin rolls down the chute, optical light sensors first measure its exact diameter and thickness. Next, electromagnetic coils induce tiny currents in the coin to test its metal alloy signature — even a slug with the exact same size fails the electromagnetic check. A solenoid gate then flips to route real coins into the cash box while rejects drop to the return slot. Payout tubes not shown; no brand implied. Simplified educational model.\n\n#shorts #vendingmachine #sensors #engineering #howitworks",
    tags: ["how vending machines check coins", "coin validator mechanism", "eddy current sensor", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-reverse-at-60mph",
    channel: "explainer",
    episode: "reverse-at-60mph",
    title: "What If You Shift Into Reverse at 60 MPH?",
    description:
      "What actually happens if you shift a car into Reverse at 60 mph? At highway speed, the transmission output shaft spins forward thousands of times a minute. In modern cars, a speed sensor detects forward motion and triggers an electronic reverse lockout — ignoring the command or dropping to neutral. In older mechanical linkages without a lockout, the reverse gear spins opposite to the shaft, so forcing the teeth together causes violent gear clashing and grinding instead of meshing. Clutch and full gearset not shown; no brand implied. Simplified educational model.\n\n#shorts #cars #transmission #engineering #howitworks",
    tags: ["shift into reverse at 60 mph", "reverse lockout transmission", "car gearbox explained", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-usb-c-reversible-plug",
    channel: "explainer",
    episode: "usb-c-reversible-plug",
    title: "How USB-C Works Upside Down Without Shorting",
    description:
      "How does a USB-C plug work both ways up without shorting out your phone? USB-C uses 24 pins arranged in two mirrored rows — 12 on top and 12 on the bottom. Power and ground pins sit in symmetrical outer pairs so flipping the plug 180° never reverses voltage. Two Configuration Channel (CC1/CC2) sensing pins detect which side is up, and an internal multiplexer routes the high-speed data lanes to match. Metal shield and full 24-pin breakout not shown; no brand implied. Simplified educational model.\n\n#shorts #usbc #electronics #engineering #howitworks",
    tags: ["how does usb c work both ways", "usb c pinout explained", "reversible usb connector", "engineering explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-catalytic-converter",
    channel: "explainer",
    episode: "catalytic-converter",
    title: "What a Catalytic Converter Does to Exhaust",
    description:
      "Toxic exhaust goes in and much cleaner gas comes out. Inside the can sits a ceramic honeycomb coated with platinum, palladium and rhodium. Platinum and palladium help carbon monoxide and unburned fuel join with oxygen, making carbon dioxide and water. Rhodium helps strip the oxygen off nitrogen oxides, leaving plain nitrogen. It has to be hot, roughly 250 to 300 °C, before it works well, so cold starts are the dirtiest part of a drive. The metals speed up the reactions without being used up. CO2 still leaves the tailpipe. Few channels drawn, molecules hugely enlarged, methane stands in for unburned fuel, oxygen sensors not shown. Simplified educational model.\n\n#shorts #cars #engineering #chemistry #howitworks",
    tags: ["how does a catalytic converter work", "catalytic converter explained", "platinum palladium rhodium", "engineering explained", "shorts"],
    categoryId: "27",
  },
  // Stok (2026-12-25, tur 3) — kuyruğun başında.
  {
    id: "explainer-timing-belt-snaps",
    channel: "explainer",
    episode: "timing-belt-snaps",
    title: "What Happens When a Timing Belt Snaps",
    description:
      "The timing belt links the crankshaft to the camshaft so the pistons and valves move in step: the cam turns once for every two turns of the crank. The valve dips into the cylinder, then gets out of the way before the piston comes up. If the belt snaps, the camshaft stops while the crankshaft keeps spinning. In an interference engine, the rising piston can hit a valve that's still open and bend it. Not every engine is built this way, and many use a chain instead. Your owner's manual lists the replacement interval. One cylinder and one valve shown, hugely slowed; tensioner not shown; no brand implied. Simplified educational model.\n\n#shorts #cars #engine #engineering #howitworks",
    tags: ["what happens when a timing belt breaks", "interference engine", "timing belt explained", "bent valves", "shorts"],
    categoryId: "27",
  },


];

/** Sabitlenmiş ve henüz yayınlanmamış ilk işi döndürür (yoksa null). */
export function pickPinnedJob(channel: ChannelId, publishedIds: Set<string>): PublishJob | null {
  return PINNED_JOBS.find((j) => j.channel === channel && !publishedIds.has(j.id)) ?? null;
}

/** Tüm Shorts videoları ilk 0.1 sn'den itibaren dinamik nöral seslendirme alır (sessiz Short üretilmez). */
export const SILENT_NICHES: ReadonlySet<PhysicsNiche> = new Set<PhysicsNiche>();

export type ExplainerJob = {
  id: string;
  channel: "explainer";
  episode: string;
  title: string;
  description: string;
  tags: string[];
  categoryId: string;
};

export type PublishJob = PhysicsJob | ExplainerJob;

export const PHYSICS_ROTATION: PhysicsNiche[] = [
  "physics-ring",
  "duel-balls",
  "galileo-vacuum-drop",
  "ames-window-illusion",
  "necker-cube-illusion",
  "gyroscope-3d",
  "pendulum-chaos-100",
  "chladni-sand",
  "gear-gauntlet-1000",
  // "crusher-split" çıkarıldı (2026-12-13, LESSONS D5): toplar kabın dışına taşıyor, sayaç 2^n ile tutarsız.
  "black-hole-eat",
  "gravity-funnel",
  "spiral-escape",
  "gravity-compare",
  "giant-vs-swarm",
  "pi-collisions",
  "brachistochrone",
  "sorting-race",
  "langtons-ant",
  "double-pendulum",
  "metronome-sync",
  "marble-drop",
  "monty-hall",
  "gravity-orbit",
  "pendulum-wave",
  "maze-race",
  "ball-grow",
  "domino-chain",
  "wave-interference",
  "fourier-draw",
  "spin-illusion",
  "doubling-ladder",
];

/**
 * Kanal 1 (Kinetic Lab) için 12 FARKLI mekanikli YPP-dostu küratörlü katalog.
 * Ardışık iki video ASLA aynı simülasyon şablonunu tekrarlamaz.
 * Her videoda benzersiz İngilizce sesli bilim/matematik anlatımı vardır.
 */
export const CURATED_PHYSICS_JOBS: PhysicsJob[] = [
  {
    id: "physics-ring-seed101",
    channel: "physics",
    niche: "physics-ring",
    seed: 101,
    seconds: 24,
    hook: "CAN IT SHATTER ALL 7 RINGS?",
    narration:
      "Each spinning ring rotates in the opposite direction, and every collision transfers kinetic energy back into the ball. Watch how fast it accelerates once the inner barriers break.",
    title: "Can 1 Ball Shatter 7 Counter-Rotating Rings? #shorts",
    description:
      "A deterministic 2D rigid-body physics simulation where a single elastic sphere bounces inside seven counter-rotating rings. Each bounce triggers a pentatonic note and builds momentum toward the final escape.\n\n#shorts #physics #simulation #science",
    tags: ["physics simulation", "satisfying physics", "kinetic energy", "shorts", "science"],
    categoryId: "28",
  },
  {
    id: "duel-balls-seed102",
    channel: "physics",
    niche: "duel-balls",
    seed: 102,
    seconds: 24,
    hook: "CYAN VS MAGENTA: WHO SURVIVES?",
    narration:
      "Two elastic spheres start with identical energy inside a shrinking arena. Tiny differences in their launch angles compound into complete chaos in under thirty seconds. Pick your color.",
    title: "Cyan vs Magenta: Chaos Theory Arena Duel #shorts",
    description:
      "Even with nearly identical starting speeds, sensitive dependence on initial conditions sends these two simulated spheres on completely different paths. Watch who takes the final point.\n\n#shorts #chaos #physics #simulation",
    tags: ["chaos theory", "physics duel", "ball simulation", "shorts", "science"],
    categoryId: "28",
  },
  {
    id: "gyroscope-3d-seed125",
    channel: "physics",
    niche: "gyroscope-3d",
    seed: 125,
    seconds: 24,
    hook: "WHY DOESN’T IT FALL? (3D)",
    narration:
      "Gravity tries to pull this spinning brass flywheel straight down — yet instead of falling, angular momentum twists that torque ninety degrees sideways into hypnotic 3D precession.",
    title: "Why a Spinning Gyroscope Defies Gravity (3D Physics) #shorts",
    description:
      "Real-time 3D PBR physics simulation of gyroscopic precession: watch angular momentum convert downward gravitational torque into smooth horizontal orbit.\n\n#shorts #gyroscope #3dphysics #science",
    tags: ["gyroscope", "angular momentum", "3d physics", "precession", "shorts"],
    categoryId: "28",
  },
  {
    id: "galileo-vacuum-drop-seed126",
    channel: "physics",
    niche: "galileo-vacuum-drop",
    seed: 126,
    seconds: 30,
    hook: "7 KG BALL VS FEATHER IN VACUUM",
    narration:
      "Drop a bowling ball and a feather together and your brain expects the ball to win. In air, drag slows the feather. Pump out the air to zero atmospheres and both hit at the exact same millisecond — gravity pulls harder on heavier mass, but heavier mass resists moving just as much.",
    title: "Why a 7kg Bowling Ball Doesn't Fall Faster Than a Feather #shorts",
    description:
      "Split-screen 60fps physics simulation of Galileo's Law: Air (1.00 atm) vs Vacuum (0.00 atm). Watch both objects hit the bottom sensor on the exact same millisecond at 9.81 m/s².\n\n#shorts #physics #galileo #vacuum #science",
    tags: ["galileo law", "bowling ball feather vacuum", "gravity physics", "simulation", "shorts"],
    categoryId: "28",
  },
  {
    id: "ames-window-illusion-seed127",
    channel: "physics",
    niche: "ames-window-illusion",
    seed: 127,
    seconds: 24,
    hook: "CAN YOU SEE IT SPIN 360°?",
    narration:
      "This window is spinning in a full three hundred sixty degree circle — yet your brain swears it is rocking back and forth. Now watch the cyan rod pass straight through solid bars without breaking. Your visual cortex would rather invent an impossible ghost rod than admit the window is a trapezoid.",
    title: "Your Brain REFUSES to See This Window Spin 360° (Ames Illusion) #shorts",
    description:
      "60fps orthographic physics simulation of the Ames Window Illusion: even with a rigid cyan rod locked to the spinning trapezoid, your brain forces it to oscillate back and forth.\n\n#shorts #opticalillusion #ameswindow #physics #brain",
    tags: ["ames window", "optical illusion", "brain test", "visual perception", "physics shorts"],
    categoryId: "28",
  },
  {
    id: "necker-cube-illusion-seed128",
    channel: "physics",
    niche: "necker-cube-illusion",
    seed: 128,
    seconds: 24,
    hook: "BLINK TO FLIP THIS CUBE",
    narration:
      "Look at the glowing ring inside this cube. Is the cyan face closer to you, or the magenta face? Blink once and watch the entire 3D geometry snap inside out. Because there are zero perspective cues, your brain literally flips a coin between two valid 3D worlds.",
    title: "Blink Once and Watch This 3D Cube Flip Inside Out (Necker Illusion) #shorts",
    description:
      "Pure orthographic 3D dot-cloud and wireframe Necker Cube simulation with zero depth cues. Focus on the glowing reticle and blink to force bistable perception to flip.\n\n#shorts #opticalillusion #neckercube #physics #brain",
    tags: ["necker cube", "optical illusion", "bistable perception", "brain test", "shorts"],
    categoryId: "28",
  },
  {
    id: "pendulum-chaos-100-seed122",
    channel: "physics",
    niche: "pendulum-chaos-100",
    seed: 122,
    seconds: 24,
    hook: "100 PENDULUMS · 0.001° APART",
    narration:
      "We released one hundred double pendulums just one thousandth of a degree apart. For five seconds they look identical — then the butterfly effect rips them into pure rainbow chaos.",
    title: "100 Double Pendulums Dropped 0.001° Apart: Pure Chaos #shorts",
    description:
      "A 60fps simulation of 100 double pendulums starting within 0.001 degrees of each other. Watch the exact second deterministic physics explodes into a rainbow chaos wave.\n\n#shorts #chaos #physics #butterflyeffect",
    tags: ["double pendulum", "butterfly effect", "chaos theory", "physics simulation", "shorts"],
    categoryId: "28",
  },
  {
    id: "chladni-sand-seed123",
    channel: "physics",
    niche: "chladni-sand",
    seed: 123,
    seconds: 24,
    hook: "SOUND TURNS SAND INTO GEOMETRY",
    narration:
      "When a metal plate vibrates at exact resonant frequencies, sand flees the moving zones and locks onto silent nodal lines — revealing hidden mathematical symmetry in sound.",
    title: "Sound Frequencies Turning 2,600 Sand Grains Into Geometry #shorts",
    description:
      "Chladni acoustic resonance from 432 Hz to 4,096 Hz: watch thousands of golden grains snap into standing-wave nodal geometry as the frequency climbs.\n\n#shorts #chladni #sound #physics",
    tags: ["chladni plate", "cymatics", "sound frequency", "physics", "shorts"],
    categoryId: "28",
  },
  {
    id: "gear-gauntlet-1000-seed124",
    channel: "physics",
    niche: "gear-gauntlet-1000",
    seed: 124,
    seconds: 24,
    hook: "1,000 BALLS VS SPINNING GEARS",
    narration:
      "One thousand neon spheres drop into a gauntlet of counter-rotating gears. Watch the survivor counter plunge as only a handful thread every narrow tooth to reach the vault.",
    title: "1,000 Balls vs Spinning Gear Gauntlet: How Many Survive? #shorts",
    description:
      "Drop 1,000 spheres through three tiers of counter-rotating gears and narrow funnels. Guess how many make it into the golden vault before the timer hits zero.\n\n#shorts #physics #simulation #satisfying",
    tags: ["1000 balls", "gear simulation", "physics gauntlet", "satisfying", "shorts"],
    categoryId: "28",
  },
  {
    id: "crusher-split-seed118",
    channel: "physics",
    niche: "crusher-split",
    seed: 118,
    seconds: 24,
    hook: "WILL IT BURST? (EACH SPLIT = 2X)",
    narration:
      "Every time the pendulum crushes a ball against the wall, it splits into two. Exponential doubling turns a single sphere into crushing pressure until the barrier shatters.",
    title: "Will It Burst? Every Crushed Ball Splits in Two #shorts",
    description:
      "Exponential doubling in a confined arena: each slam splits every crushed sphere in two — 1, 2, 4, 8, 16, 64, 256 — building unstoppable pressure against the floor.\n\n#shorts #physics #exponential #simulation",
    tags: ["exponential doubling", "physics simulation", "satisfying", "science", "shorts"],
    categoryId: "28",
  },
  {
    id: "black-hole-eat-seed119",
    channel: "physics",
    niche: "black-hole-eat",
    seed: 119,
    seconds: 24,
    hook: "CAN THE BLACK HOLE EAT THEM ALL?",
    narration:
      "Every orbiting particle swallowed by the singularity expands its event horizon and multiplies its gravitational pull. Watch the final containment ring collapse inward.",
    title: "Can One Growing Black Hole Devour Every Orbit? #shorts",
    description:
      "As a black hole absorbs mass, its Schwarzschild radius grows proportionally — pulling outer orbits inward faster and faster until nothing escapes.\n\n#shorts #blackhole #space #physics",
    tags: ["black hole", "gravity simulation", "astrophysics", "space", "shorts"],
    categoryId: "28",
  },
  {
    id: "gravity-funnel-seed120",
    channel: "physics",
    niche: "gravity-funnel",
    seed: 120,
    seconds: 24,
    hook: "WATCH SPACETIME BEND IN 3D",
    narration:
      "Einstein showed that gravity isn't an invisible string — it is the curvature of spacetime itself. Watch two thousand particles warp into a shimmering 3D wormhole funnel.",
    title: "2,000 Particles Bending Into a 3D Wormhole Funnel #shorts",
    description:
      "A 3D-projected particle visualization of Einstein's spacetime curvature: watch a flat rotating disc warp smoothly into a glowing hourglass gravity well.\n\n#shorts #spacetime #physics #3d",
    tags: ["spacetime curvature", "wormhole", "general relativity", "physics", "shorts"],
    categoryId: "28",
  },
  {
    id: "spiral-escape-seed121",
    channel: "physics",
    niche: "spiral-escape",
    seed: 121,
    seconds: 24,
    hook: "CAN IT SHATTER THE RAINBOW CORE?",
    narration:
      "As the comet accelerates down an Archimedean spiral, centripetal acceleration climbs with every curve — smashing through twenty-eight energy gates in sync with the beat.",
    title: "Rainbow Spiral Acceleration: 28 Gates to the Core #shorts",
    description:
      "Watch three glowing comets race down a rainbow Archimedean spiral, shattering every color gate in sync with escalating harmonic beats.\n\n#shorts #spiral #satisfying #physics",
    tags: ["spiral simulation", "satisfying physics", "archimedean spiral", "science", "shorts"],
    categoryId: "28",
  },
  {
    id: "gravity-compare-seed201",
    channel: "physics",
    niche: "gravity-compare",
    seed: 201,
    seconds: 24,
    hook: "MOON VS EARTH VS JUPITER",
    narration:
      "Drop three identical balls from the same height on the Moon, Earth, and Jupiter. On Jupiter, gravity is over fifteen times stronger than on the Moon — watch how fast the bounce counter explodes.",
    title: "Dropping a Ball on the Moon vs Earth vs Jupiter #shorts",
    description:
      "3-way split-screen gravity comparison: Moon (1.6 m/s²) vs Earth (9.8 m/s²) vs Jupiter (24.8 m/s²). Watch all three simultaneously!\n\n#shorts #space #gravity #physics #nasa",
    tags: ["planet gravity", "moon vs earth vs jupiter", "physics simulation", "space", "shorts"],
    categoryId: "28",
  },
  {
    id: "brachistochrone-seed114",
    channel: "physics",
    niche: "brachistochrone",
    seed: 114,
    seconds: 24,
    hook: "SHORTEST ISN'T FASTEST",
    narration:
      "Four balls, four ramps, and the straight line is the slowest. The curve called a cycloid wins every time because it trades distance for early speed.",
    title: "The Straight Line LOSES This Gravity Race #shorts",
    description:
      "The Brachistochrone problem proved that the shortest path between two points is NOT the fastest under gravity. Watch the cycloid curve overtake the straight ramp every single time.\n\n#shorts #brachistochrone #physics #math",
    tags: ["brachistochrone", "cycloid", "gravity race", "physics", "shorts"],
    categoryId: "28",
  },
  {
    id: "metronome-sync-seed116",
    channel: "physics",
    niche: "metronome-sync",
    seed: 116,
    seconds: 24,
    hook: "THEY SYNC THEMSELVES...",
    narration:
      "Thirty-two metronomes start completely out of step. The board they sit on moves just slightly, and those tiny pushes pull every beat into perfect sync.",
    title: "32 Metronomes Start in Chaos… Then This Happens #shorts",
    description:
      "Coupled Kuramoto oscillators on a freely sliding board transfer microscopic momentum pulses until 32 random rhythms lock into 100% unison.\n\n#shorts #metronomes #physics #synchronization",
    tags: ["metronome sync", "kuramoto model", "physics", "satisfying", "shorts"],
    categoryId: "28",
  },
  // ▶ VİRAL FORMATLAR (sessiz) sesli videolarla DÖNÜŞÜMLÜ: @biologistmichael (22.2M) & @pixiomstudio (~16M)
  {
    id: "spin-illusion-seed1",
    channel: "physics",
    niche: "spin-illusion",
    seed: 1,
    seconds: 16,
    hook: "REVERSE THE SPIN WITH YOUR MIND",
    narration: "There is no right answer. Your brain picks the direction. Stare at the center, blink, and make it reverse.",
    title: "Your Mind Can Reverse This Spinning Cylinder #shorts",
    description: "Your mind is powerful: reverse the spin of the gray cylinder. ✨ Without depth cues your brain has to guess the direction, so with focus you can flip it. Comment if you made it spin both ways!\n\n✨ Follow for a new one every day\n\n#shorts #illusion #brain #opticalillusion #science",
    tags: ["optical illusion", "brain test", "spinning illusion", "perception", "shorts"],
    categoryId: "28",
  },
  {
    id: "giant-vs-swarm-seed202",
    channel: "physics",
    niche: "giant-vs-swarm",
    seed: 202,
    seconds: 24,
    hook: "1 GIANT BALL VS 100 TINY BALLS",
    narration:
      "One massive sphere enters a circular arena packed with a hundred tiny balls. Watch how momentum transfers from the heavy giant into the swarm, launching tiny particles at supersonic speeds.",
    title: "1 Giant Heavy Ball vs 100 Tiny Balls (Physics Simulation) #shorts",
    description:
      "Elastic momentum transfer in a 2D circular arena: 1 heavy sphere (45x mass) colliding with 100 lightweight particles.\n\n#shorts #physics #simulation #satisfying #science",
    tags: ["physics simulation", "momentum transfer", "elastic collision", "satisfying", "shorts"],
    categoryId: "28",
  },
  {
    id: "doubling-ladder-seed1",
    channel: "physics",
    niche: "doubling-ladder",
    seed: 1,
    seconds: 30,
    hook: "HOW MANY FOLDS TO REACH THE MOON?",
    narration: "Fold a sheet of paper in half, again and again. Every fold doubles it. Guess the number before it lands.",
    title: "How Many Paper Folds to Reach the Moon? #shorts",
    description: "Fold a 0.1 mm sheet of paper in half. Again. And again. Past a dice, a cat, you, the Burj Khalifa, Everest, space, the Space Station… Guess before it lands: how many folds for the Moon? 👇\n\n✨ Follow for a new one every day\n\n#shorts #math #space #exponentialgrowth #science",
    tags: ["exponential growth", "paper folding", "math", "space", "shorts"],
    categoryId: "28",
  },
  {
    id: "pi-collisions-seed113",
    channel: "physics",
    niche: "pi-collisions",
    seed: 113,
    seconds: 24,
    hook: "COUNT THE CLACKS...",
    narration:
      "These two blocks only bounce, yet the number of collisions spells out the digits of pi. Make the big block a hundred times heavier, and you unlock one more digit.",
    title: "These Two Blocks Calculate Pi Just By Colliding #shorts",
    description:
      "Galperin's billiard theorem in action: two elastic blocks colliding against a wall naturally compute 31, 314, and 3,141 — the exact digits of Pi.\n\n#shorts #pi #math #physics",
    tags: ["pi collisions", "mathematics", "physics simulation", "science", "shorts"],
    categoryId: "28",
  },
  {
    id: "spin-illusion-seed10",
    channel: "physics",
    niche: "spin-illusion",
    seed: 10,
    seconds: 16,
    hook: "CAN YOU MAKE IT SPIN BOTH WAYS?",
    narration: "Your visual system has no depth cues here. Watch the cone and try to flip its direction with your mind.",
    title: "Can You Make This Cone Spin BOTH Ways? #shorts",
    description: "Only your brain decides which way this pink cone spins. Try to reverse it: stare at the tip, blink, try again. Most people need 3 tries.\n\n✨ Follow for a new one every day\n\n#shorts #illusion #brain #opticalillusion #science",
    tags: ["optical illusion", "brain test", "spinning illusion", "perception", "shorts"],
    categoryId: "28",
  },
  {
    id: "langtons-ant-seed115",
    channel: "physics",
    niche: "langtons-ant",
    seed: 115,
    seconds: 24,
    hook: "WAIT FOR STEP 10,000...",
    narration:
      "This ant follows just two rules: turn right on white, left on black. For ten thousand steps it looks like chaos, then it suddenly builds a perfect highway, and no one fully knows why.",
    title: "This Ant Goes Crazy… Then Builds a Highway #shorts",
    description:
      "Langton's Ant is a two-rule cellular automaton that wanders chaotically for 10,000 steps before spontaneously locking into a repeating 104-step diagonal highway.\n\n#shorts #langtonsant #chaos #computerscience",
    tags: ["langtons ant", "cellular automata", "chaos theory", "math", "shorts"],
    categoryId: "28",
  },
  {
    id: "doubling-ladder-seed4",
    channel: "physics",
    niche: "doubling-ladder",
    seed: 4,
    seconds: 30,
    hook: "ONE BACTERIUM LINED UP… HOW LONG TO THE SUN?",
    narration: "One bacterium divides. Then again. Line them up and watch exponential growth race past the Moon toward the Sun.",
    title: "One Bacterium Doubling… When Does It Reach the Sun? #shorts",
    description: "Start with a single 2 µm bacterium. Every division doubles the line. Guess how many divisions until it reaches the Sun 👇\n\n✨ Follow for a new one every day\n\n#shorts #math #space #exponentialgrowth #science",
    tags: ["exponential growth", "paper folding", "math", "space", "shorts"],
    categoryId: "28",
  },
  {
    id: "monty-hall-seed117",
    channel: "physics",
    niche: "monty-hall",
    seed: 117,
    seconds: 24,
    hook: "SWITCH OR STAY?",
    narration:
      "Three doors, one prize, and the host opens a losing door. Switching wins two out of three times, and these thousand simulated games prove it.",
    title: "1,000 Games Prove Your Brain Is Wrong (Monty Hall) #shorts",
    description:
      "The most counterintuitive probability paradox in math: watch 1,000 live simulated games prove why switching doors doubles your odds from 33.3% to 66.7%.\n\n#shorts #montyhall #probability #math",
    tags: ["monty hall problem", "probability", "math paradox", "statistics", "shorts"],
    categoryId: "28",
  },
  {
    id: "spin-illusion-seed19",
    channel: "physics",
    niche: "spin-illusion",
    seed: 19,
    seconds: 16,
    hook: "WHICH WAY IS THE SPHERE SPINNING?",
    narration: "Left or right? There is no correct answer. Your brain chooses, and you can switch it.",
    title: "Which Way Is This Sphere Spinning? (Your Brain Decides) #shorts",
    description: "Left or right? This green sphere has no depth cues, so your brain picks a direction. Can you switch it? Comment LEFT or RIGHT.\n\n✨ Follow for a new one every day\n\n#shorts #illusion #brain #opticalillusion #science",
    tags: ["optical illusion", "brain test", "spinning illusion", "perception", "shorts"],
    categoryId: "28",
  },
  {
    id: "sorting-race-seed103",
    channel: "physics",
    niche: "sorting-race",
    seed: 103,
    seconds: 24,
    hook: "WHICH ALGORITHM WINS THE RACE?",
    narration:
      "Every time you search your phone or stream a video, sorting algorithms run in the background. Watch how a divide-and-conquer algorithm crushes brute force in real time.",
    title: "Sorting Algorithms Racing Side by Side #shorts",
    description:
      "Visualizing time complexity in action: watch classic computer science sorting algorithms compete on the exact same shuffled array, with every comparison mapped to pitch.\n\n#shorts #computerscience #algorithms #coding",
    tags: ["sorting algorithm", "computer science", "visualization", "coding", "shorts"],
    categoryId: "28",
  },
  {
    id: "doubling-ladder-seed6",
    channel: "physics",
    niche: "doubling-ladder",
    seed: 6,
    seconds: 30,
    hook: "HOW MANY FOLDS TO OUTGROW THE UNIVERSE?",
    narration: "Every fold doubles the thickness. Past the Sun, past Pluto, across the Milky Way, and beyond the observable universe.",
    title: "How Many Paper Folds to Outgrow the Universe? #shorts",
    description: "Fold a sheet of paper in half over and over. Past the Moon, the Sun, Pluto, the Milky Way, Andromeda… Guess before it lands: how many folds to outgrow the observable universe? 👇\n\n✨ Follow for a new one every day\n\n#shorts #math #space #exponentialgrowth #science",
    tags: ["exponential growth", "paper folding", "math", "space", "shorts"],
    categoryId: "28",
  },
  {
    id: "double-pendulum-seed104",
    channel: "physics",
    niche: "double-pendulum",
    seed: 104,
    seconds: 24,
    hook: "0.001 RADIANS APART — WATCH CHAOS",
    narration:
      "Both double pendulums are released from almost the exact same angle — separated by just one thousandth of a radian. For a few seconds they look identical, and then chaos theory tears them completely apart.",
    title: "Released 0.001 Radians Apart — Chaos Theory in Action #shorts",
    description:
      "A classic demonstration of deterministic chaos: two double pendulums with nearly identical initial angles trace matching arcs before diverging exponentially into completely unrelated trajectories.\n\n#shorts #chaostheory #physics #math",
    tags: ["double pendulum", "chaos theory", "butterfly effect", "physics", "shorts"],
    categoryId: "28",
  },
  {
    id: "marble-drop-seed105",
    channel: "physics",
    niche: "marble-drop",
    seed: 105,
    seconds: 24,
    hook: "WHICH MARBLE WINS THE GAUNTLET?",
    narration:
      "Gravity pulls every marble with the exact same acceleration, yet peg collisions turn a simple drop into a Galton-board probability race. Watch which lane breaks away at the bottom.",
    title: "Gravity Marble Gauntlet: Probability in Motion #shorts",
    description:
      "Inspired by the Galton board and real-world collision mechanics, these marbles navigate a multi-stage obstacle gauntlet under uniform gravity. Every peg bounce shifts the odds.\n\n#shorts #marblerace #physics #probability",
    tags: ["marble race", "galton board", "gravity simulation", "physics", "shorts"],
    categoryId: "28",
  },
  {
    id: "gravity-orbit-seed106",
    channel: "physics",
    niche: "gravity-orbit",
    seed: 106,
    seconds: 24,
    hook: "THE UNSOLVABLE 3-BODY PROBLEM",
    narration:
      "Two planets orbiting each other are easy to predict forever. Add a third body and Newton's gravity becomes mathematically unsolvable — creating wild gravitational slingshots that never repeat.",
    title: "The Unsolvable 3-Body Gravity Problem Visualized #shorts",
    description:
      "Three glowing masses interacting solely through Newton's law of universal gravitation. Watch how close encounters trigger dramatic gravitational slingshots across space.\n\n#shorts #threebodyproblem #space #physics",
    tags: ["three body problem", "orbital mechanics", "gravity", "astronomy", "shorts"],
    categoryId: "28",
  },
  {
    id: "pendulum-wave-seed107",
    channel: "physics",
    niche: "pendulum-wave",
    seed: 107,
    seconds: 24,
    hook: "WAIT FOR THE PERFECT SYNC...",
    narration:
      "Fifteen uncoupled pendulums with slightly different lengths create traveling waves, double helices, and total chaos — before snapping back into perfect harmony at the end.",
    title: "15 Pendulums Go From Chaos to Perfect Sync #shorts",
    description:
      "A pendulum wave happens when each pendulum completes one extra oscillation per cycle compared to its neighbor. Watch phase alignment emerge out of apparent randomness.\n\n#shorts #pendulum #physics #waves",
    tags: ["pendulum wave", "harmonic motion", "physics", "satisfying", "shorts"],
    categoryId: "28",
  },
  {
    id: "maze-race-seed108",
    channel: "physics",
    niche: "maze-race",
    seed: 108,
    seconds: 24,
    hook: "BLIND SEARCH VS A* AI PATHFINDING",
    narration:
      "On the bottom, Breadth-First Search blindly floods every single corridor. On the top, the A-star heuristic algorithm estimates distance to the goal — the exact math behind GPS navigation and game AI.",
    title: "BFS Flood Fill vs A* Pathfinding AI Maze Race #shorts",
    description:
      "A side-by-side computer science race comparing blind Breadth-First Search against A* heuristic pathfinding on the exact same randomly generated maze.\n\n#shorts #algorithms #pathfinding #computerscience",
    tags: ["a star algorithm", "pathfinding", "maze solver", "computer science", "shorts"],
    categoryId: "28",
  },
  {
    id: "ball-grow-seed109",
    channel: "physics",
    niche: "ball-grow",
    seed: 109,
    seconds: 24,
    hook: "IT GROWS ON EVERY SINGLE BOUNCE",
    narration:
      "Every wall collision expands the ball's radius by a fixed percentage. That turns simple bouncing into exponential growth until the sphere completely fills the circle.",
    title: "Exponential Growth: Ball Expands Every Bounce #shorts",
    description:
      "Exponential growth looks slow at first and then happens all at once. Watch how a fixed radius gain per bounce accelerates the collision frequency until there is zero room left.\n\n#shorts #math #physics #exponential",
    tags: ["exponential growth", "math visualization", "physics simulation", "shorts"],
    categoryId: "28",
  },
  {
    id: "domino-chain-seed110",
    channel: "physics",
    niche: "domino-chain",
    seed: 110,
    seconds: 24,
    hook: "1 TINY DOMINO TOPPLES A GIANT",
    narration:
      "A single domino can knock over another domino one and a half times its own size. That geometric energy amplification means a chain of just twenty-nine dominoes could topple the Empire State Building.",
    title: "Exponential Domino Chain: Tiny Push, Giant Crash #shorts",
    description:
      "Each domino stores gravitational potential energy waiting to be released by a tiny nudge. Watch geometric scaling amplify a whisper-light tap into a massive final impact.\n\n#shorts #physics #domino #energy",
    tags: ["domino effect", "exponential scaling", "potential energy", "physics", "shorts"],
    categoryId: "28",
  },
  {
    id: "wave-interference-seed111",
    channel: "physics",
    niche: "wave-interference",
    seed: 111,
    seconds: 24,
    hook: "WHEN TWO WAVES CANCEL EACH OTHER",
    narration:
      "When two wave crests meet, they amplify into a glowing bright peak. When a crest meets a trough, they erase each other completely — the exact same physics behind Wi-Fi dead zones and noise-canceling headphones.",
    title: "Wave Interference: How Two Waves Create Silence & Light #shorts",
    description:
      "Visualizing constructive and destructive wave interference from two coherent oscillators. Watch bright antinodes and dark nodal lines shift dynamically as frequency sweeps.\n\n#shorts #waves #physics #optics",
    tags: ["wave interference", "physics", "constructive interference", "science", "shorts"],
    categoryId: "28",
  },
  {
    id: "fourier-draw-seed112",
    channel: "physics",
    niche: "fourier-draw",
    seed: 112,
    seconds: 24,
    hook: "DRAWING ANY SHAPE USING ONLY CIRCLES",
    narration:
      "Joseph Fourier proved that almost any shape or sound wave in the universe can be built by stacking rotating circles at different speeds. Watch these harmonic epicycles trace pure geometry out of thin air.",
    title: "Fourier Transform: Drawing Complex Shapes With Circles #shorts",
    description:
      "A real-time visualization of Fourier epicycles — rotating harmonic vectors summed tip-to-tail to trace intricate geometric paths. The mathematical backbone of MP3, JPEG, and 5G.\n\n#shorts #fourier #math #visualization",
    tags: ["fourier transform", "epicycles", "mathematics", "visual math", "shorts"],
    categoryId: "28",
  },
];

/**
 * Kanal 2 (Clear Mechanics) — 30 hazır İngilizce mühendislik & bilim açıklayıcı bölüm!
 * Günde 2 video = 15 gün kesintisiz, günde 1 video = 1 ay kesintisiz özgün YPP içeriği.
 */
export const EXPLAINER_JOBS: ExplainerJob[] = [
  {
    id: "explainer-four-stroke-3d",
    channel: "explainer",
    episode: "four-stroke-3d",
    title: "How a 4-Stroke Engine Actually Works (3D Cutaway) #shorts",
    description:
      "Intake, Compression, Power, Exhaust — watch how a single copper piston, two overhead valves, and one spark turn liquid fuel into thousands of RPM inside a 4-stroke engine.\n\n#shorts #engine #howitworks #engineering",
    tags: ["4 stroke engine", "how engines work", "car mechanics", "engineering", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-fibonacci-gears",
    channel: "explainer",
    episode: "fibonacci-gears",
    title: "How Do Non-Round Fibonacci Gears Spin Without Jamming? #shorts",
    description:
      "These logarithmic golden-ratio gears aren't even circular — yet their radii always sum to the exact shaft distance D, turning smooth constant rotation into a pulsing speed wave.\n\n#shorts #gears #math #engineering",
    tags: ["fibonacci gears", "non circular gears", "math in motion", "engineering", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-potential-vs-kinetic",
    channel: "explainer",
    episode: "potential-vs-kinetic",
    title: "Potential vs Kinetic Energy Visualized in Real Time #shorts",
    description:
      "Watch gravitational potential energy (mgh) and kinetic energy (1/2 mv²) trade places every single swing while total mechanical energy E stays rock solid.\n\n#shorts #physics #energy #science",
    tags: ["potential energy", "kinetic energy", "conservation of energy", "physics", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-countersteering-3d",
    channel: "explainer",
    episode: "countersteering-3d",
    title: "To Turn Left on a Motorcycle, You Must Steer RIGHT First (3D) #shorts",
    description:
      "At highway speed, pushing the left handlebar briefly steers the front wheel RIGHT — tipping the motorcycle into a left lean so the curved tire carves the corner.\n\n#shorts #countersteering #motorcyclephysics #engineering",
    tags: ["countersteering", "motorcycle physics", "how it works", "engineering", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-extreme-gear-ratio",
    channel: "explainer",
    episode: "extreme-gear-ratio",
    title: "How Many Cranks to Spin the Last Gear Just Once? #shorts",
    description:
      "Six cascaded compound gears, each turning 5 times slower than the last. That multiplies into a 15,625 to 1 reduction — watch how little the final golden gear moves per crank.\n\n#shorts #gears #mechanics #math",
    tags: ["gear ratio", "mechanical advantage", "compound gears", "engineering", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-engine-4way-battle",
    channel: "explainer",
    episode: "engine-4way-battle",
    title: "4-Way Engine Battle: 2-Stroke vs 4-Stroke vs Rotary vs EV #shorts",
    description:
      "Four completely different ways to turn energy into motion, side by side in real time: 2-Stroke, 4-Stroke, Wankel Rotary, and Brushless Electric. Which engineering design wins?\n\n#shorts #engines #ev #engineering",
    tags: ["engine comparison", "wankel rotary", "electric motor", "4 stroke", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-car-differential-3d",
    channel: "explainer",
    episode: "car-differential-3d",
    title: "How a Car Differential Lets Wheels Spin at Different Speeds (3D) #shorts",
    description:
      "When a car turns, the outside wheel travels farther — so why doesn't the axle snap? Step inside a 3D X-Ray rear axle to watch spider gears split 50/50 power into 30 RPM inner and 70 RPM outer wheel speeds.\n\n#shorts #differential #3dengineering #mechanics",
    tags: ["car differential", "spider gears", "how cars work", "3d engineering", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-pin-tumbler-lock",
    channel: "explainer",
    episode: "pin-tumbler-lock",
    title: "Why Does ONLY Your Key Open Your Door? #shorts",
    description:
      "Inside every standard door lock are spring-loaded driver pins and key pins split at different heights. Only the exact cuts on your key align every split along the shear line so the cylinder can turn.\n\n#shorts #howitworks #engineering #science",
    tags: ["how locks work", "pin tumbler lock", "engineering", "how it works", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-airplane-wing",
    channel: "explainer",
    episode: "airplane-wing",
    title: "How Does 400 Tons of Metal Float in Thin Air? #shorts",
    description:
      "An airplane wing's curved airfoil shape and angle of attack accelerate airflow over the top and deflect air downward, creating a pressure difference that generates massive upward lift.\n\n#shorts #aviation #howitworks #engineering",
    tags: ["how airplanes fly", "aerodynamics", "lift", "engineering", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-tape-measure-hook",
    channel: "explainer",
    episode: "tape-measure-hook",
    title: "Your Tape Measure's Loose Hook Isn't Broken #shorts",
    description:
      "That wobbly metal hook slides by exactly its own thickness so both inside push measurements and outside pull measurements stay 100% accurate. Bonus: the slot grips a nail head!\n\n#shorts #engineering #howitworks #tools",
    tags: ["tape measure", "engineering design", "how it works", "everyday genius", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-airplane-vacuum-toilet",
    channel: "explainer",
    episode: "airplane-vacuum-toilet",
    title: "Why Airplane Toilets Are So LOUD #shorts",
    description:
      "Airplane toilets don't flush with heavy water tanks — they use a low-pressure vacuum tank under the floor. When the valve snaps open, pressurized cabin air rushes in with a roar.\n\n#shorts #aviation #howitworks #engineering",
    tags: ["airplane toilet", "aviation engineering", "vacuum physics", "how it works", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-earth-to-marble",
    channel: "explainer",
    episode: "earth-to-marble",
    title: "What If Earth Were Compressed to the Size of a Marble? #shorts",
    description:
      "Crush Earth's entire 6-septillion-kilogram mass down to 18 millimeters wide and you cross the Schwarzschild radius — turning our planet into a black hole while the Moon keeps orbiting normally.\n\n#shorts #nasa #space #blackhole #physics",
    tags: ["black hole", "schwarzschild radius", "nasa", "space physics", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-sun-black-hole",
    channel: "explainer",
    episode: "sun-black-hole",
    title: "If the Sun Turned Into a Black Hole, Earth Wouldn't Get Sucked In #shorts",
    description:
      "Black holes aren't cosmic vacuum cleaners: if the Sun became a black hole of the exact same mass, Earth's orbit wouldn't change at all — we'd just freeze in total darkness.\n\n#shorts #space #blackhole #nasa #science",
    tags: ["sun black hole", "orbital mechanics", "space myth", "astronomy", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-light-speed-mars",
    channel: "explainer",
    episode: "light-speed-mars",
    title: "How Painfully Slow the Speed of Light Looks in Space #shorts",
    description:
      "At 299,792 kilometers per second, light circles Earth 7.5 times every second — yet it takes 1.3 seconds to reach the Moon and over 12 minutes to crawl to Mars.\n\n#shorts #speedoflight #space #nasa #physics",
    tags: ["speed of light", "space scale", "mars", "nasa", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-key-fob-rolling-code",
    channel: "explainer",
    episode: "key-fob-rolling-code",
    title: "Why Thieves Can't Just Record Your Car Key #shorts",
    description:
      "Modern car keys use rolling-code cryptography: your fob and car share a secret counter so every unlock generates a one-time code, instantly rejecting replayed recordings.\n\n#shorts #cars #cybersecurity #howitworks",
    tags: ["rolling code", "car key", "cryptography", "automotive engineering", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-tuned-mass-damper",
    channel: "explainer",
    episode: "tuned-mass-damper",
    title: "The 660-Ton Ball Keeping This Skyscraper Standing #shorts",
    description:
      "Suspended near the top of Taipei 101 is a 660-ton steel tuned mass damper. During typhoons and earthquakes, it swings out of phase with the tower while hydraulic dampers turn sway into heat.\n\n#shorts #skyscrapers #civilengineering #howitworks",
    tags: ["tuned mass damper", "taipei 101", "civil engineering", "physics", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-pop-up-toaster",
    channel: "explainer",
    episode: "pop-up-toaster",
    title: "How Your Toaster Knows When to Pop #shorts",
    description:
      "Pushing the lever loads a spring while an electromagnet holds the bread down as nichrome wires glow red. When the circuit timer cuts power to the magnet, the spring launches your toast! (Older models used a bimetallic strip.)\n\n#shorts #toaster #engineering #howitworks",
    tags: ["how toasters work", "electromagnet", "everyday engineering", "how it works", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-noise-canceling",
    channel: "explainer",
    episode: "noise-canceling",
    title: "Noise-Canceling Headphones Don't Block Sound — They Erase It #shorts",
    description:
      "Active noise cancellation uses tiny microphones to measure incoming sound waves and instantly plays an inverted anti-noise wave. When peak meets trough, destructive interference cancels the sound.\n\n#shorts #physics #howitworks #technology",
    tags: ["noise canceling", "sound waves", "destructive interference", "tech explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-car-differential",
    channel: "explainer",
    episode: "car-differential",
    title: "Why Don't Your Car's Wheels Skid Every Time You Turn? #shorts",
    description:
      "During a turn, your outer wheels must travel farther than your inner wheels. The mechanical differential uses spider gears to split engine torque while letting each wheel spin at its own speed.\n\n#shorts #cars #engineering #howitworks",
    tags: ["car differential", "mechanical engineering", "how cars work", "gears", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-touchscreen",
    channel: "explainer",
    episode: "touchscreen",
    title: "How Your Phone Screen Senses Electricity in Your Finger #shorts",
    description:
      "Capacitive touchscreens hold a tiny invisible electrostatic grid across the glass. Because your fingertip conducts electricity, touching the glass alters local capacitance at exact X-Y coordinates.\n\n#shorts #technology #howitworks #science",
    tags: ["how touchscreens work", "capacitive touch", "smartphones", "electronics", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-submarine",
    channel: "explainer",
    episode: "submarine",
    title: "How a 10,000-Ton Submarine Sinks and Rises on Command #shorts",
    description:
      "Submarines control buoyancy using ballast tanks. Flooding the tanks with seawater makes the sub denser than water to dive; blasting compressed air back in pushes water out to surface.\n\n#shorts #submarine #physics #engineering",
    tags: ["how submarines work", "buoyancy", "ballast tanks", "engineering", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-qr-code",
    channel: "explainer",
    episode: "qr-code",
    title: "You Can Destroy 30% of a QR Code and It Still Scans #shorts",
    description:
      "QR codes use Reed-Solomon error correction math to store redundant data across the grid. Even if coffee spills or scratches wipe out nearly a third of the pattern, your camera reconstructs the link.\n\n#shorts #qrcode #computerscience #howitworks",
    tags: ["how qr codes work", "reed solomon", "computer science", "tech explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-mechanical-watch",
    channel: "explainer",
    episode: "mechanical-watch",
    title: "No Battery, No Chip — How a Mechanical Watch Tracks Every Second #shorts",
    description:
      "A coiled mainspring stores mechanical energy while the balance wheel and escapement release it in precise, rhythmic ticks — regulating gears that sweep the seconds, minutes, and hours.\n\n#shorts #watches #engineering #howitworks",
    tags: ["mechanical watch", "escapement", "horology", "engineering", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-wifi-walls",
    channel: "explainer",
    episode: "wifi-walls",
    title: "Why Can Wi-Fi Pass Through Walls When Light Can't? #shorts",
    description:
      "Visible light and Wi-Fi are both electromagnetic waves, but Wi-Fi wavelengths are millions of times longer. Drywall absorbs short visible wavelengths while letting longer 2.4 GHz radio waves pass through.\n\n#shorts #wifi #physics #howitworks",
    tags: ["how wifi works", "electromagnetic spectrum", "radio waves", "physics", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-bulletproof-vest",
    channel: "explainer",
    episode: "bulletproof-vest",
    title: "How Fabric Thinner Than a Book Stops a Bullet #shorts",
    description:
      "Kevlar fibers are woven into a tight molecular net five times stronger than steel by weight. On impact, the weave stretches and spreads the bullet's kinetic energy across the entire panel.\n\n#shorts #kevlar #engineering #howitworks",
    tags: ["bulletproof vest", "kevlar", "materials science", "engineering", "shorts"],
    categoryId: "27",
  },
  // --- 20 Yeni Mühendislik & Bilim Bölümü (#11 - #30) ---
  {
    id: "explainer-jet-engine",
    channel: "explainer",
    episode: "jet-engine",
    title: "How a Jet Engine Generates 100,000 Pounds of Thrust #shorts",
    description:
      "Suck, squeeze, bang, blow: inside a modern turbofan jet engine, giant intake blades compress incoming air, ignite fuel at over 1,500°C, and blast exhaust backward to launch airliners across continents.\n\n#shorts #aviation #jetengine #engineering",
    tags: ["how jet engines work", "turbofan", "aerospace engineering", "aviation", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-mri-scanner",
    channel: "explainer",
    episode: "mri-scanner",
    title: "How an MRI Sees Inside Your Body Without X-Rays #shorts",
    description:
      "An MRI uses superconducting magnets 60,000 times stronger than Earth's magnetic field to align hydrogen protons in your body's water, then listens to the radio echoes they emit as they snap back.\n\n#shorts #mri #medicaltech #science",
    tags: ["how mri works", "medical engineering", "physics", "science explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-gps-satellites",
    channel: "explainer",
    episode: "gps-satellites",
    title: "How GPS Pinpoints You Within 3 Meters From Space #shorts",
    description:
      "GPS satellites broadcast ultra-precise atomic clock timestamps at the speed of light. By measuring tiny nanosecond arrival delays from at least four satellites, your phone trilaterates your exact spot on Earth.\n\n#shorts #gps #space #engineering",
    tags: ["how gps works", "satellites", "trilateration", "technology explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-lithium-battery",
    channel: "explainer",
    episode: "lithium-battery",
    title: "What Actually Happens Inside Your Phone Battery? #shorts",
    description:
      "When your phone runs, lithium ions shuttle through an electrolyte separator from anode to cathode while forcing electrons through your phone's circuit. Plugging in the charger pushes them right back.\n\n#shorts #battery #technology #engineering",
    tags: ["lithium ion battery", "how batteries work", "chemistry", "tech explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-airbag",
    channel: "explainer",
    episode: "airbag",
    title: "How a Car Airbag Inflates in Just 30 Milliseconds #shorts",
    description:
      "Faster than the blink of an eye, an accelerometer detects violent deceleration, fires an igniter, and triggers a controlled chemical reaction that floods the cushion with nitrogen gas before impact.\n\n#shorts #airbag #cars #engineering",
    tags: ["how airbags work", "car safety", "automotive engineering", "science", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-fiber-optic",
    channel: "explainer",
    episode: "fiber-optic",
    title: "How Fiber Optic Cables Carry the Internet at Light Speed #shorts",
    description:
      "Instead of electricity in copper, fiber optics fire billions of laser pulses per second through hair-thin glass strands. Total internal reflection traps the light even around bends across entire oceans.\n\n#shorts #fiberoptic #internet #physics",
    tags: ["fiber optic", "total internal reflection", "internet", "optics", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-hydraulic-press",
    channel: "explainer",
    episode: "hydraulic-press",
    title: "How a Hydraulic Press Crushes Solid Steel Using Liquid #shorts",
    description:
      "Because liquid is virtually incompressible, Pascal's Law multiplies force proportionally to piston area: a small push on a narrow piston becomes hundreds of tons of crushing power on a wide piston.\n\n#shorts #hydraulicpress #physics #engineering",
    tags: ["hydraulic press", "pascals law", "mechanical engineering", "physics", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-rocket-nozzle",
    channel: "explainer",
    episode: "rocket-nozzle",
    title: "Why Every Rocket Nozzle Is Shaped Like a Bell #shorts",
    description:
      "A De Laval nozzle squeezes hot combustion gas to Mach 1 at its narrow throat, then expands it through a sculpted bell — turning chaotic heat pressure into a razor-straight supersonic exhaust jet.\n\n#shorts #rockets #space #aerospace",
    tags: ["rocket nozzle", "de laval nozzle", "aerospace", "rocket science", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-automatic-transmission",
    channel: "explainer",
    episode: "automatic-transmission",
    title: "How an Automatic Transmission Shifts Gears Without a Clutch #shorts",
    description:
      "Inside an automatic gearbox sits a planetary gearset: a central sun gear, orbiting planet gears, and an outer ring gear. Locking different members changes speed and torque ratios seamlessly.\n\n#shorts #cars #transmission #engineering",
    tags: ["automatic transmission", "planetary gears", "how cars work", "engineering", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-solar-panel",
    channel: "explainer",
    episode: "solar-panel",
    title: "How Solar Panels Turn Sunlight Directly Into Electricity #shorts",
    description:
      "When photons from the sun hit a silicon P-N junction, they knock electrons loose. The cell's built-in electric field sweeps those electrons in one direction, creating clean direct current with zero moving parts.\n\n#shorts #solar #renewableenergy #physics",
    tags: ["how solar panels work", "photovoltaic", "renewable energy", "physics", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-microwave-oven",
    channel: "explainer",
    episode: "microwave-oven",
    title: "Why Microwaves Heat Your Food While the Plate Stays Cool #shorts",
    description:
      "A magnetron floods the cavity with 2.45 GHz electromagnetic waves that flip polar water molecules billions of times per second, generating friction heat directly inside the food.\n\n#shorts #microwave #physics #science",
    tags: ["how microwaves work", "magnetron", "physics", "everyday science", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-seatbelt-lock",
    channel: "explainer",
    episode: "seatbelt-lock",
    title: "How Your Seatbelt Moves Freely Yet Locks Instantly in a Crash #shorts",
    description:
      "Pull gently and the retractor spool spins smoothly. Slam the brakes and a weighted pendulum swings forward, snapping a steel pawl into ratchet teeth to lock the belt solid in milliseconds.\n\n#shorts #seatbelt #engineering #cars",
    tags: ["how seatbelts work", "car safety", "mechanical engineering", "how it works", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-disc-brake",
    channel: "explainer",
    episode: "disc-brake",
    title: "How Disc Brakes Stop a 2-Ton Car in Seconds #shorts",
    description:
      "Pressing the pedal pressurizes brake fluid, forcing caliper pistons to clamp high-friction pads against a spinning steel rotor — converting deadly kinetic energy directly into thermal heat.\n\n#shorts #brakes #cars #engineering",
    tags: ["disc brakes", "automotive engineering", "friction", "how cars work", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-electric-motor",
    channel: "explainer",
    episode: "electric-motor",
    title: "How Electric Motors Deliver Instant 100% Torque #shorts",
    description:
      "By rapidly flipping the polarity of copper stator electromagnets around a permanent-magnet rotor, an electric motor pulls and pushes the shaft in a continuous circle with over 90% efficiency.\n\n#shorts #electricmotor #ev #engineering",
    tags: ["how electric motors work", "electromagnetism", "ev tech", "engineering", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-barcode-scanner",
    channel: "explainer",
    episode: "barcode-scanner",
    title: "How a Barcode Scanner Reads Stripes in a Split Second #shorts",
    description:
      "A sweeping red laser hits white bars that reflect light back and black bars that absorb it. A photodiode converts that flashing reflection pattern into crisp binary 1s and 0s.\n\n#shorts #barcode #technology #howitworks",
    tags: ["how barcode scanners work", "laser", "binary", "tech explained", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-induction-cooktop",
    channel: "explainer",
    episode: "induction-cooktop",
    title: "How an Induction Stove Boils Water While Staying Cool to Touch #shorts",
    description:
      "A hidden copper coil creates a rapidly oscillating magnetic field that passes straight through the glass and induces swirling eddy currents inside the iron pan — turning the pan itself into the heater.\n\n#shorts #induction #physics #engineering",
    tags: ["induction cooktop", "eddy currents", "electromagnetism", "physics", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-suspension-bridge",
    channel: "explainer",
    episode: "suspension-bridge",
    title: "How Suspension Bridges Hold Thousands of Tons on Cables #shorts",
    description:
      "Vertical suspender ropes transfer roadway weight into colossal parabolic main cables under pure tension, channeling millions of pounds safely down the towers in compression and into deep bedrock anchorages.\n\n#shorts #bridges #civilengineering #howitworks",
    tags: ["suspension bridge", "civil engineering", "tension and compression", "architecture", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-maglev-train",
    channel: "explainer",
    episode: "maglev-train",
    title: "How a Maglev Train Flies at 600 km/h With Zero Wheels #shorts",
    description:
      "Superconducting magnets levitate the train centimeters above the track to eliminate rolling friction completely, while alternating magnetic poles in the guideway pull and push it at airplane speeds.\n\n#shorts #maglev #trains #engineering",
    tags: ["maglev train", "magnetic levitation", "superconductors", "engineering", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-heart-pacemaker",
    channel: "explainer",
    episode: "heart-pacemaker",
    title: "How a Tiny Pacemaker Keeps a Heart Beating for Years #shorts",
    description:
      "A microchip and battery smaller than a matchbox listen to your heart's natural electrical ECG wave every millisecond. The instant a beat is missed, it fires a gentle micro-pulse to keep blood flowing.\n\n#shorts #pacemaker #biomedical #science",
    tags: ["heart pacemaker", "biomedical engineering", "ecg", "medical science", "shorts"],
    categoryId: "27",
  },
  {
    id: "explainer-lidar-sensor",
    channel: "explainer",
    episode: "lidar-sensor",
    title: "How Self-Driving Cars Map the World in 3D With Lasers #shorts",
    description:
      "LiDAR spins and fires millions of invisible infrared laser pulses every second. By timing each reflection down to the nanosecond, the car builds a centimeter-accurate live 3D point cloud.\n\n#shorts #lidar #selfdriving #technology",
    tags: ["how lidar works", "self driving cars", "autonomous vehicles", "tech explained", "shorts"],
    categoryId: "27",
  },
];

const INFINITE_ANGLES: Record<
  PhysicsNiche,
  { hooks: string[]; narrations: string[]; titlePrefix: string; topic: string }
> = {
  "physics-ring": {
    hooks: ["7 RINGS VS GRAVITY", "ENERGY TRANSFER TEST", "CAN IT BREAK RING 7?"],
    narrations: [
      "Watch how rotational timing and elastic bounces combine to break through seven nested barriers.",
      "Every collision boosts speed slightly — notice how quickly the final three rings shatter.",
    ],
    titlePrefix: "7-Ring Physics Escape Simulation",
    topic: "elastic collisions and rotational timing",
  },
  "duel-balls": {
    hooks: ["CHAOS DUEL SIMULATION", "WHO TAKES THE ARENA?", "TWO BALLS, ONE WINNER"],
    narrations: [
      "Two simulated spheres with identical starting energy collide until only one claims the arena.",
      "Tiny angle differences create completely unpredictable trajectories in this 2D collision duel.",
    ],
    titlePrefix: "2D Elastic Collision Duel",
    topic: "conservation of momentum and chaos theory",
  },
  "sorting-race": {
    hooks: ["ALGORITHM SPEED TEST", "WHICH SORT WINS?", "LIVE CODE RACE"],
    narrations: [
      "Watch classic sorting algorithms race on a brand-new shuffled dataset in real time.",
      "Every comparison plays a musical tone so you can literally hear time complexity in action.",
    ],
    titlePrefix: "Sorting Algorithm Speed Race",
    topic: "computer science time complexity",
  },
  "marble-drop": {
    hooks: ["GRAVITY GAUNTLET RACE", "PROBABILITY IN MOTION", "PICK YOUR WINNING LANE"],
    narrations: [
      "Uniform gravity meets hundreds of peg collisions — pick a color and see if probability favors it.",
      "Just like a Galton board, tiny early deflections decide the entire marble race.",
    ],
    titlePrefix: "Gravity Marble Gauntlet",
    topic: "gravity and collision probability",
  },
  "pendulum-wave": {
    hooks: ["HARMONIC WAVE SYNC", "CHAOS TO ORDER", "15 PENDULUMS IN SYNC"],
    narrations: [
      "Fifteen independent pendulums drift into waves, spirals, and chaos before realigning on cue.",
      "No strings connect them — pure harmonic phase math creates every pattern you see.",
    ],
    titlePrefix: "15-Pendulum Harmonic Wave",
    topic: "simple harmonic motion and wave phase",
  },
  "ball-grow": {
    hooks: ["EXPONENTIAL BOUNCE TEST", "GROWING EVERY HIT", "ZERO SPACE LEFT"],
    narrations: [
      "Each wall collision expands the sphere, shrinking its free path until bounces accelerate rapidly.",
      "Watch how steady per-bounce growth turns into rapid compression inside a fixed boundary.",
    ],
    titlePrefix: "Exponential Bounce Growth",
    topic: "exponential growth and collision frequency",
  },
  "double-pendulum": {
    hooks: ["BUTTERFLY EFFECT LIVE", "CHAOTIC DOUBLE PENDULUM", "0.001 RADIANS APART"],
    narrations: [
      "Two double pendulums start almost identically — watch sensitive dependence on initial conditions explode into chaos.",
      "Even with zero randomness, nonlinear gravity makes long-term prediction completely impossible.",
    ],
    titlePrefix: "Chaotic Double Pendulum Divergence",
    topic: "deterministic chaos and sensitive initial conditions",
  },
  "gravity-orbit": {
    hooks: ["3-BODY GRAVITY SLINGSHOT", "ORBITAL CHAOS LIVE", "NEWTON'S 3-BODY DANCE"],
    narrations: [
      "Three masses pull on each other under pure Newtonian gravity — watch how close passes launch violent slingshots.",
      "No closed-form formula can predict this three-body orbit over long spans of time.",
    ],
    titlePrefix: "3-Body Gravitational Dance",
    topic: "Newtonian orbital mechanics and gravitational slingshots",
  },
  "maze-race": {
    hooks: ["BFS VS A* AI RACE", "HEURISTIC AI VS FLOOD FILL", "WHICH SOLVER WINS?"],
    narrations: [
      "Watch how A-star's distance heuristic cuts straight through a brand-new maze while blind search explores every dead end.",
      "This exact pathfinding duel powers modern GPS routing, robotics, and video game navigation.",
    ],
    titlePrefix: "Maze Solver Race: BFS vs A* AI",
    topic: "heuristic pathfinding and graph search algorithms",
  },
  "domino-chain": {
    hooks: ["EXPONENTIAL DOMINO POWER", "TINY TAP, GIANT CRASH", "ENERGY AMPLIFICATION"],
    narrations: [
      "Each falling domino releases stored potential energy to topple a larger neighbor in a geometric cascade.",
      "Watch how a tiny initial tap scales up step by step into a colossal final impact.",
    ],
    titlePrefix: "Exponential Domino Cascade",
    topic: "gravitational potential energy and geometric amplification",
  },
  "wave-interference": {
    hooks: ["CONSTRUCTIVE VS DESTRUCTIVE", "DUAL WAVE INTERFERENCE", "RESONANCE PATTERNS LIVE"],
    narrations: [
      "Two synchronized wave emitters sweep frequency — creating glowing constructive peaks and silent destructive nodes.",
      "Watch wave superposition sculpt shifting geometric interference patterns in real time.",
    ],
    titlePrefix: "Dual-Source Wave Interference",
    topic: "wave superposition and resonance",
  },
  "fourier-draw": {
    hooks: ["FOURIER EPICYCLES ART", "PURE CIRCLES DRAW SHAPES", "HARMONIC MATH IN MOTION"],
    narrations: [
      "Stack rotating harmonic circles at different frequencies and their tip can trace almost any closed curve in mathematics.",
      "Watch Fourier synthesis build complex geometry out of nothing but spinning circles.",
    ],
    titlePrefix: "Fourier Epicycles Geometry",
    topic: "Fourier series and harmonic synthesis",
  },
  "pi-collisions": {
    hooks: ["COUNT THE CLACKS...", "BLOCKS CALCULATE PI", "3 → 31 → 314 → 3141"],
    narrations: [
      "Two elastic blocks colliding with a wall naturally count out the exact digits of Pi.",
      "Multiply the heavy block's mass by one hundred and you unlock another digit of Pi.",
    ],
    titlePrefix: "Two Blocks Calculating Pi",
    topic: "Galperin's billiard theorem and elastic collisions",
  },
  "brachistochrone": {
    hooks: ["SHORTEST ISN'T FASTEST", "STRAIGHT LINE LOSES", "CYCLOID VS STRAIGHT"],
    narrations: [
      "The shortest path between two points is not the fastest under gravity — watch the cycloid curve steal the lead.",
      "Trading distance for an early gravity boost lets the curved track crush the straight ramp.",
    ],
    titlePrefix: "Brachistochrone Gravity Race",
    topic: "calculus of variations and the cycloid curve",
  },
  "langtons-ant": {
    hooks: ["WAIT FOR STEP 10,000...", "TWO RULES → HIGHWAY", "CHAOS TO ORDER"],
    narrations: [
      "Two tiny rules create ten thousand steps of pure chaos — until an infinite diagonal highway suddenly emerges.",
      "Watch order spontaneously crystallize out of randomness in Langton's Ant.",
    ],
    titlePrefix: "Langton's Ant Chaos Highway",
    topic: "cellular automata and emergent complexity",
  },
  "metronome-sync": {
    hooks: ["THEY SYNC THEMSELVES...", "32 METRONOMES IN SYNC", "CHAOS TO UNISON"],
    narrations: [
      "Thirty-two random metronomes share tiny pushes through a sliding board until every beat snaps into perfect unison.",
      "Watch Kuramoto synchronization turn thirty-two chaotic rhythms into a single hypnotic pulse.",
    ],
    titlePrefix: "32 Metronomes Self-Sync",
    topic: "coupled oscillators and spontaneous synchronization",
  },
  "monty-hall": {
    hooks: ["SWITCH OR STAY?", "1,000 GAMES PROVE IT", "33% VS 66.7%"],
    narrations: [
      "One thousand simulated games settle the Monty Hall debate once and for all — switching doors doubles your odds.",
      "Watch the live win bars lock onto 33 percent for staying versus 67 percent for switching.",
    ],
    titlePrefix: "Monty Hall 1,000-Game Proof",
    topic: "conditional probability and the Monty Hall paradox",
  },
  "gravity-compare": {
    hooks: ["MOON VS EARTH VS JUPITER", "3 PLANETS · 1 DROP", "JUPITER GRAVITY IS INSANE"],
    narrations: [
      "Watch three identical balls bounce under Moon, Earth, and Jupiter gravity side by side.",
      "Jupiter pulls over fifteen times harder than the Moon — count how many extra bounces it gets.",
    ],
    titlePrefix: "Planet Gravity 3-Way Comparison",
    topic: "planetary surface gravity across the Solar System",
  },
  "giant-vs-swarm": {
    hooks: ["1 GIANT VS 100 TINY BALLS", "MOMENTUM TRANSFER CHAOS", "HEAVY VS SWARM"],
    narrations: [
      "One heavy sphere transfers its momentum into a swarm of a hundred tiny particles.",
      "Watch conservation of momentum catapult lightweight balls across the arena.",
    ],
    titlePrefix: "1 Giant Ball vs 100 Tiny Balls",
    topic: "elastic momentum transfer and kinetic energy",
  },
  "spin-illusion": {
    hooks: ["REVERSE THE SPIN WITH YOUR MIND", "WHICH WAY IS IT SPINNING?", "CAN YOU MAKE IT SPIN BOTH WAYS?"],
    narrations: [
      "There is no right answer. Your brain chooses the direction, and with focus you can flip it.",
      "Without depth cues, your visual system has to guess. Stare at the center and make it reverse.",
    ],
    titlePrefix: "Your Mind Can Reverse This Spin",
    topic: "bistable perception and the kinetic depth effect",
  },
  "doubling-ladder": {
    hooks: ["HOW MANY FOLDS TO REACH THE MOON?", "GUESS BEFORE IT LANDS", "THE POWER OF DOUBLING"],
    narrations: [
      "Every step doubles it. Guess the number before it lands.",
      "Exponential growth starts invisible, then explodes past everything you know.",
    ],
    titlePrefix: "How Many Doublings Does It Take?",
    topic: "exponential growth and the power of doubling",
  },
  "crusher-split": {
    hooks: ["WILL IT BURST? (2X SPLIT)", "EVERY SLAM DOUBLES THEM", "EXPONENTIAL CRUSHER"],
    narrations: [
      "Every time the pendulum slams a ball into the hazard wall, it splits into two — until exponential pressure shatters the floor.",
      "Watch one single sphere multiply into hundreds of colliding balls under relentless kinetic slams.",
    ],
    titlePrefix: "Pendulum Crusher 2x Split",
    topic: "exponential doubling and kinetic pressure",
  },
  "black-hole-eat": {
    hooks: ["CAN IT EAT THEM ALL?", "GROWING EVENT HORIZON", "GRAVITY SINGULARITY"],
    narrations: [
      "Each swallowed orbit expands the black hole's Schwarzschild radius, pulling outer particles inward faster and faster.",
      "Watch gravitational accretion devour an entire orbiting field until the outer ring collapses.",
    ],
    titlePrefix: "Growing Black Hole Accretion",
    topic: "black hole accretion and Schwarzschild radius",
  },
  "gravity-funnel": {
    hooks: ["WATCH SPACETIME BEND", "3D WORMHOLE FUNNEL", "EINSTEIN'S GRAVITY WELL"],
    narrations: [
      "Two thousand rotating particles warp smoothly downward to visualize Einstein's curved spacetime funnel.",
      "Watch a flat shimmering disc bend into a glowing 3D gravitational wormhole.",
    ],
    titlePrefix: "3D Spacetime Gravity Funnel",
    topic: "Einstein's spacetime curvature and 3D projection",
  },
  "spiral-escape": {
    hooks: ["RAINBOW SPIRAL RUSH", "28 GATES TO THE CORE", "CENTRIPETAL BEAT RACE"],
    narrations: [
      "Three glowing comets accelerate down an Archimedean spiral, shattering twenty-eight color gates in sync with the beat.",
      "Watch centripetal acceleration climb with every curve until the rainbow core explodes.",
    ],
    titlePrefix: "Rainbow Spiral Gate Smash",
    topic: "Archimedean spirals and centripetal acceleration",
  },
  "pendulum-chaos-100": {
    hooks: ["100 PENDULUMS · 0.001° APART", "THE BUTTERFLY EFFECT LIVE", "WATCH CHAOS EXPLODE"],
    narrations: [
      "One hundred double pendulums start less than a thousandth of a degree apart — then explode into a rainbow chaos wave.",
      "Watch the exact moment deterministic physics loses all predictability in real time.",
    ],
    titlePrefix: "100 Double Pendulums Butterfly Effect",
    topic: "chaos theory and sensitive dependence on initial conditions",
  },
  "chladni-sand": {
    hooks: ["SOUND TURNS SAND TO GEOMETRY", "432 HZ TO 4096 HZ CYMATICS", "HIDDEN SOUND PATTERNS"],
    narrations: [
      "Acoustic vibrations bounce thousands of golden sand grains onto silent nodal lines, sculpting pure geometry from sound.",
      "Watch standing wave frequencies morph sand across five resonant eigenmodes.",
    ],
    titlePrefix: "Chladni Sound Resonance Patterns",
    topic: "cymatics and Chladni acoustic standing-wave eigenmodes",
  },
  "gear-gauntlet-1000": {
    hooks: ["1,000 BALLS VS SPINNING GEARS", "HOW MANY SURVIVE?", "SPINNING GEAR GAUNTLET"],
    narrations: [
      "One thousand glowing spheres pour into counter-rotating mechanical gears — watch how many survive to the golden vault.",
      "Count the survivors as spinning gear teeth scatter a thousand falling marbles.",
    ],
    titlePrefix: "1,000 Balls vs Spinning Gears",
    topic: "rigid-body gear collisions and statistical survival",
  },
  "gyroscope-3d": {
    hooks: ["WHY DOESN’T IT FALL? (3D)", "GRAVITY DEFIED BY SPIN", "ANGULAR MOMENTUM MAGIC"],
    narrations: [
      "Spin a heavy golden flywheel at twelve thousand RPM and downward gravity bends sideways into impossible 3D precession.",
      "Watch angular momentum lock a hovering gyroscope against gravity in real time.",
    ],
    titlePrefix: "3D Gyroscope Defying Gravity",
    topic: "gyroscopic precession and conservation of angular momentum",
  },
  "galileo-vacuum-drop": {
    hooks: ["7 KG BALL VS FEATHER (VACUUM)", "AIR VS 0.00 ATM VACUUM", "GALILEO'S LAW IN 60FPS"],
    narrations: [
      "Drop a bowling ball and a feather together in air and drag slows the feather. Pump out the air to zero atmospheres and both hit on the exact same millisecond at nine point eight one meters per second squared.",
      "Gravity pulls harder on heavier mass, but heavier mass resists accelerating just as much — watch both land at 0.000 ms gap.",
    ],
    titlePrefix: "Bowling Ball vs Feather in Vacuum",
    topic: "Galileo's law of free fall and equivalence of inertial and gravitational mass",
  },
  "penny-drop-tower": {
    hooks: ["CAN A FALLING PENNY KILL?", "PENNY VS 381 M DROP", "NO AIR VS REAL AIR"],
    narrations: [
      "Without air, a penny dropped from a skyscraper would land at nearly two hundred miles per hour. With air, it tumbles and tops out around twenty-five.",
      "A flat, light penny reaches terminal velocity after about fifty feet — after that, air drag stops it from speeding up.",
    ],
    titlePrefix: "Penny Dropped From a Skyscraper",
    topic: "terminal velocity, air drag and free fall",
  },
  "falling-elevator-jump": {
    hooks: ["JUMP TO SURVIVE?", "54 MPH ELEVATOR DROP", "YOUR JUMP VS THE FALL"],
    narrations: [
      "A ten-story elevator fall hits at about fifty-four miles per hour. Your best jump only takes off about seven of them.",
      "Jumping at the last second barely changes your impact speed — safety brakes on the rails are what really save you.",
    ],
    titlePrefix: "Jumping in a Falling Elevator",
    topic: "free fall, relative velocity and impact speed",
  },
  "earth-stops-spinning": {
    hooks: ["EARTH STOPS. YOU DON'T.", "1,000 MPH SLIDE", "1 DAY = 1 YEAR"],
    narrations: [
      "At the equator the ground carries you east at about a thousand miles per hour. Stop the planet and you keep going.",
      "Inertia means anything not bolted down keeps its eastward speed — oceans and air included.",
    ],
    titlePrefix: "If Earth Stopped Spinning",
    topic: "inertia, rotational speed and Earth's rotation",
  },
  "cannon-fire-vs-drop": {
    hooks: ["FIRED VS DROPPED", "WHICH LANDS FIRST?", "400 M/S VS 0 M/S"],
    narrations: [
      "A fired cannonball and a dropped one fall at the same rate. Sideways speed does not change how fast gravity pulls you down.",
      "From one meter up and ignoring air, both land after about zero point four five seconds. In real air, drag makes the fired one land a hair later.",
    ],
    titlePrefix: "Fired vs Dropped Cannonball",
    topic: "projectile motion and independence of horizontal and vertical motion",
  },
  "paper-fold-moon": {
    hooks: ["42 FOLDS → THE MOON?", "EXPONENTIAL GROWTH SHOCK", "0.1 MM TO 439,804 KM"],
    narrations: [
      "Doubling a 0.1 mm sheet of paper 42 times reaches 439,804 kilometers — past the Moon.",
      "Twenty-seven folds beats Mount Everest, thirty reaches space, and forty-two passes the Moon.",
    ],
    titlePrefix: "Fold Paper 42 Times to the Moon",
    topic: "exponential growth and powers of two",
  },
  "whip-crack-sonic-boom": {
    hooks: ["WHY DOES A WHIP CRACK?", "TIP BREAKS 343 M/S", "MINI SONIC BOOM"],
    narrations: [
      "As a wave travels down a tapered whip, the lighter tip accelerates past 343 meters per second and makes a tiny sonic boom.",
      "A whip crack is not leather slapping leather — it is the tip breaking the speed of sound.",
    ],
    titlePrefix: "Whip Crack Sonic Boom",
    topic: "wave acceleration and sonic boom",
  },
  "kettle-whistle-vortex": {
    hooks: ["WHY DOES A KETTLE WHISTLE?", "TWO HOLES, NO REED", "STEAM VORTEX SOUND"],
    narrations: [
      "Fast steam crossing two thin holes inside a kettle spout oscillates rapidly, creating the pressure pulses we hear as a whistle.",
      "No reed or moving parts — just an oscillating steam jet between two tiny holes.",
    ],
    titlePrefix: "Kettle Whistle Physics",
    topic: "fluid jet instability and acoustic oscillation",
  },
  "static-vs-rolling-car": {
    hooks: ["HARD TO START, EASY TO ROLL?", "600 N VS 180 N", "THE FIRST INCH"],
    narrations: [
      "Starting a stalled car requires overcoming inertia and static friction; once rolling, rolling resistance is much lower.",
      "Keeping a heavy car rolling at walking speed takes roughly a third of the force needed to break it free from rest.",
    ],
    titlePrefix: "Static vs Rolling Resistance",
    topic: "static friction, inertia and rolling resistance",
  },
  "spinning-egg-raw-vs-boiled": {
    hooks: ["RAW VS BOILED EGG TEST", "SPIN · TAP · LET GO", "PURE INERTIA"],
    narrations: [
      "Stop a spinning raw egg for half a second and let go — the swirling liquid inside drags the shell back into motion.",
      "A hard-boiled egg stops dead because it is solid, while a raw egg restarts its spin by rotational inertia.",
    ],
    titlePrefix: "Raw vs Boiled Egg Spin",
    topic: "rotational inertia of rigid vs fluid interiors",
  },
  "bus-brake-inertia": {
    hooks: ["WHY DO YOU LURCH FORWARD?", "NOTHING PUSHED YOU", "NEWTON'S FIRST LAW"],
    narrations: [
      "When a bus brakes, floor friction slows your feet while your upper body keeps moving forward by inertia.",
      "Nothing pushes you forward on a braking bus — your body simply tries to keep its forward speed.",
    ],
    titlePrefix: "Bus Braking Inertia",
    topic: "inertia and Newton's first law of motion",
  },
  "mountain-boiling-point": {
    hooks: ["WHY WATER BOILS AT 90°C?", "PRESSURE VS BOILING", "HIGH ALTITUDE COOKING"],
    narrations: [
      "At 3,000 meters up, air pressure drops to about 70 kilopascals, so water boils early at roughly 90 degrees Celsius.",
      "Boiling happens when vapor pressure matches air pressure — less air above means a cooler boil.",
    ],
    titlePrefix: "Mountain Boiling Point",
    topic: "atmospheric pressure and boiling point",
  },
  "swing-pump": {
    hooks: ["NOBODY IS PUSHING. HOW?", "IT IS ALL TIMING", "STAND LOW, CROUCH HIGH"],
    narrations: [
      "Standing up at the bottom of a swing takes extra work, and that energy makes the next swing higher.",
      "Crouching at the top gives back less energy than standing up at the bottom cost, so the swing keeps the difference.",
    ],
    titlePrefix: "Swing",
    topic: "why pumping makes a swing go higher",
  },
  "bike-self-stable": {
    hooks: ["NO RIDER. NO FALL?", "IT STEERS ITSELF", "BIKES, EXPLAINED"],
    narrations: [
      "When a rolling bike leans, its front wheel steers into the lean and brings the wheels back under it.",
      "In 2011, researchers canceled the wheels' gyroscopic effect, and their test bike still balanced itself.",
    ],
    titlePrefix: "Riderless Bike",
    topic: "why a moving bike with no rider can stay upright",
  },
  "balloon-static": {
    hooks: ["WHY DOES IT STICK?", "A NEUTRAL WALL PULLS?", "STATIC, EXPLAINED"],
    narrations: [
      "Rubbing moves electrons from your hair to the balloon, leaving it negatively charged.",
      "The balloon nudges the wall's electrons away, so the nearby surface turns slightly positive.",
    ],
    titlePrefix: "Static",
    topic: "why a rubbed balloon sticks to a wall",
  },
  "magnifier-leaf": {
    hooks: ["HOW DOES A LENS BURN?", "SAME SUN, SMALLER SPOT", "≈ 2,900× CONCENTRATED"],
    narrations: [
      "A magnifying glass squeezes sunlight from a 10 cm circle into a spot about 2 mm wide.",
      "The lens adds no energy; it just concentrates the same sunlight about 2,900 times.",
    ],
    titlePrefix: "Lens",
    topic: "why a magnifying glass can burn a leaf",
  },
  "rubber-band-snap": {
    hooks: ["WHY DOES IT SNAP BACK?", "INSIDE A RUBBER BAND", "TANGLED ON PURPOSE"],
    narrations: [
      "Stretching straightens rubber's coiled chains; heat jiggling pulls them back toward a tangle.",
      "A rubber band snaps back because its molecule chains would rather be tangled.",
    ],
    titlePrefix: "Rubber",
    topic: "why a stretched rubber band snaps back",
  },
  "rubber-vs-clay": {
    hooks: ["WHY DOES ONLY ONE BOUNCE?", "SAME DROP, SAME ENERGY", "RUBBER vs CLAY"],
    narrations: [
      "A rubber ball springs back and returns most of its energy; clay keeps the dent and turns it into heat.",
      "Both balls hit with the same energy, but only one gives it back.",
    ],
    titlePrefix: "Bounce",
    topic: "why a rubber ball bounces and a clay ball does not",
  },
  "bent-straw": {
    hooks: ["IS THE STRAW BROKEN?", "THE LIGHT BENT", "WHERE IS THE STRAW REALLY?"],
    narrations: [
      "Light bends as it leaves the water, and your brain traces it back in a straight line.",
      "Water slows light to about 75% of its speed in air, so rays bend at the surface.",
    ],
    titlePrefix: "Refraction",
    topic: "why a straw looks bent in water",
  },
  "skier-tuck": {
    hooks: ["WHY DO SKIERS CROUCH?", "225 N vs 94 N", "THE TUCK ADVANTAGE"],
    narrations: [
      "A tuck cuts the area pushing through the air, so drag drops and top speed rises.",
      "Drag grows with frontal area and speed squared; that is why racers tuck.",
    ],
    titlePrefix: "Drag",
    topic: "why skiers tuck to go faster",
  },
  "cloud-vs-raindrop": {
    hooks: ["WHY DO CLOUDS FLOAT?", "TONS OF WATER, NOT FALLING", "1 cm/s vs 6.5 m/s"],
    narrations: [
      "Cloud droplets fall about a centimeter per second, so rising air holds them up.",
      "A raindrop is a million droplets of water, and it falls about 6.5 meters per second.",
    ],
    titlePrefix: "Drag",
    topic: "why clouds float but rain falls",
  },
  "hammer-impact": {
    hooks: ["THUMB vs HAMMER", "WHY ONE SWING WORKS", "5,000 NEWTONS"],
    narrations: [
      "A hammer stops in about a millisecond, so its momentum turns into a huge average force.",
      "Same momentum, shorter stop: that is why a hammer beats your thumb.",
    ],
    titlePrefix: "Impulse",
    topic: "why a hammer drives a nail",
  },
  "ice-floats": {
    hooks: ["WHY DOES ICE FLOAT?", "FROZEN WATER EXPANDS", "ICE IS LESS DENSE"],
    narrations: [
      "Freezing locks water into open hexagons, so ice takes about nine percent more space and floats.",
      "Ice is about 0.92 grams per cubic centimeter, lighter than the water it floats in.",
    ],
    titlePrefix: "Density",
    topic: "why ice floats on water",
  },
  "door-torque": {
    hooks: ["WHY IS THIS SO HARD?", "TORQUE = FORCE × DISTANCE", "PUSH FAR FROM THE HINGE"],
    narrations: [
      "Pushing a door near the hinge needs far more force because the lever arm is short.",
      "Ten newtons at the handle does what eighty newtons does near the hinge.",
    ],
    titlePrefix: "Torque",
    topic: "torque and lever arms",
  },
  "straw-pressure": {
    hooks: ["HOW DOES A STRAW WORK?", "YOU DON'T PULL IT", "AIR DOES THE PUSHING"],
    narrations: [
      "Sipping lowers the pressure in the straw; the air outside pushes the drink up.",
      "About one kilopascal of pressure difference lifts water about ten centimeters.",
    ],
    titlePrefix: "Air Pressure",
    topic: "air pressure and drinking straws",
  },
  "ship-float": {
    hooks: ["HOW DOES STEEL FLOAT?", "SOLID STEEL SINKS", "A HULL IS MOSTLY AIR"],
    narrations: [
      "A steel hull floats because it pushes aside its own weight in water before it runs out of hull.",
      "The same steel as a solid block can only push aside a fraction of its weight in water, so it sinks.",
    ],
    titlePrefix: "Buoyancy",
    topic: "Archimedes principle and buoyancy",
  },
  "tightrope-pole": {
    hooks: ["WHY THE LONG POLE?", "HARDER TO TIP", "MORE TIME TO RECOVER"],
    narrations: [
      "A long pole puts mass far from the rope, raising the moment of inertia so a lean grows more slowly.",
      "The same lean takes longer to become a fall when you carry a long pole.",
    ],
    titlePrefix: "Balance",
    topic: "moment of inertia and balance",
  },
  "curve-grip": {
    hooks: ["2× SPEED = 4× GRIP", "WHY CARS SLIDE WIDE", "THE CURVE SPEED LIMIT"],
    narrations: [
      "The sideways push a car needs in a curve grows with speed squared; past the tires' grip limit it slides wide.",
      "Double the speed through a curve and the tires need four times the grip.",
    ],
    titlePrefix: "Curve",
    topic: "centripetal force, friction and driving",
  },
  "ladder-slip": {
    hooks: ["WHY LADDERS SLIP", "THE 51° LIMIT", "THE WALL PUSHES BACK"],
    narrations: [
      "A wall pushes a leaning ladder outward, harder the flatter it leans; past a critical angle floor friction cannot hold the feet.",
      "Friction has a ceiling: the friction coefficient times the weight.",
    ],
    titlePrefix: "Ladder",
    topic: "friction, torque and static equilibrium",
  },
  "magnus-curve": {
    hooks: ["WHY DOES IT CURVE?", "THE INVISIBLE PUSH", "SPIN BENDS THE PATH"],
    narrations: [
      "A spinning ball speeds up the air on one side and slows it on the other; lower pressure on the fast side pushes the ball sideways.",
      "Topspin, curveballs and free kicks all bend for the same reason: the Magnus effect.",
    ],
    titlePrefix: "Magnus",
    topic: "spin, airflow and the Magnus effect",
  },
  "orbit-falling": {
    hooks: ["STILL 89% GRAVITY?", "WHY ASTRONAUTS FLOAT", "THE STATION IS FALLING"],
    narrations: [
      "At 400 kilometers up gravity is still about 89 percent as strong; the station floats because it is falling around Earth at 7.7 kilometers per second.",
      "Fire a cannonball sideways fast enough and the ground curves away as fast as it falls: that is an orbit.",
    ],
    titlePrefix: "Orbit",
    topic: "orbits, free fall and gravity",
  },
  "tablecloth-yank": {
    hooks: ["CAN YOU YANK IT?", "SLOW PULL VS FAST PULL", "WHY THE PLATE STAYS"],
    narrations: [
      "Friction only pushes the plate while the cloth slides under it, so a 0.1 second yank moves the plate just a couple of centimeters.",
      "Pull slowly and friction has time to carry the plate off the table; pull fast and inertia keeps it in place.",
    ],
    titlePrefix: "Tablecloth Trick",
    topic: "inertia, friction and impulse",
  },
  "siren-doppler": {
    hooks: ["WHY DOES THE PITCH DROP?", "SAME SIREN, TWO PITCHES", "THE SIREN NEVER CHANGES"],
    narrations: [
      "A moving siren squeezes its sound waves together ahead of it and stretches them behind, so you hear a higher pitch, then a lower one.",
      "At 30 meters per second a 700 hertz siren sounds like about 767 hertz coming and 644 hertz going.",
    ],
    titlePrefix: "Doppler Effect",
    topic: "the Doppler effect and sound waves",
  },
  "crumple-zone": {
    hooks: ["WHY CRUMPLE?", "SOFT CAR, SAFER CRASH", "SAME CRASH, 1/10 THE FORCE"],
    narrations: [
      "Both cars must lose the same momentum; stretching the stop from 0.01 to 0.1 seconds cuts the average force to a tenth.",
      "Momentum change equals force times time, so a crumple zone buys time and the cabin stays intact.",
    ],
    titlePrefix: "Crumple Zone",
    topic: "impulse, momentum and crash safety",
  },
  "thunder-delay": {
    hooks: ["WHY THE DELAY?", "FLASH… THEN BOOM", "HOW FAR WAS THAT STRIKE?"],
    narrations: [
      "Light from a strike 3 km away arrives in about 0.00001 seconds, but sound at 343 meters per second takes almost 9 seconds.",
      "Count the seconds from flash to thunder and divide by three to get the distance in kilometers, or by five for miles.",
    ],
    titlePrefix: "Flash-to-Bang",
    topic: "speed of sound vs speed of light",
  },
  "skydiver-terminal": {
    hooks: ["WHY DO YOU STOP SPEEDING UP?", "120 MPH AND NOT FASTER", "THE SKYDIVER SPEED LIMIT"],
    narrations: [
      "Air drag grows with the square of speed, so a falling skydiver stops speeding up once drag equals weight: about 120 mph belly-down.",
      "Head-down, less of the body faces the air, so drag balances weight only at a higher speed, around 150 to 180 mph.",
    ],
    titlePrefix: "Skydiver Terminal Velocity",
    topic: "air drag and terminal velocity",
  },
  "throw-angle-45": {
    hooks: ["WHICH ANGLE WINS?", "30°, 45° OR 60°?", "THE FARTHEST THROW"],
    narrations: [
      "Without air, a throw at 45 degrees goes farthest because it splits the speed best between time in the air and forward motion.",
      "Thirty and sixty degrees land at the same distance at the same speed; 45 degrees lands about sixteen percent farther.",
    ],
    titlePrefix: "Best Throwing Angle",
    topic: "projectile motion and launch angle",
  },
  "anchor-pool-level": {
    hooks: ["RISE OR FALL?", "ANCHOR OVERBOARD: WATCH THE LINE", "THE POOL LEVEL PUZZLE"],
    narrations: [
      "A floating anchor in a boat displaces its weight in water, but on the bottom it displaces only its volume, so the pool level drops.",
      "Fifty kilograms of steel in a boat pushes aside fifty liters; sunk, it pushes aside about six, so the water line falls.",
    ],
    titlePrefix: "Anchor Overboard",
    topic: "buoyancy and Archimedes' principle",
  },
  "seesaw-torque": {
    hooks: ["CAN THE CHILD WIN?", "LIGHTER BUT STILL BALANCED", "WHY DISTANCE BEATS WEIGHT"],
    narrations: [
      "A seesaw turns by weight times distance from the pivot, so a child half the weight balances an adult by sitting twice as far out.",
      "Twenty kilograms at two meters makes the same turning effect as forty kilograms at one meter, so an ideal seesaw sits level.",
    ],
    titlePrefix: "Seesaw Torque",
    topic: "torque, levers and rotational balance",
  },
  "spring-stretch-energy": {
    hooks: ["TWICE THE STRETCH = ?", "DOES A SPRING STORE 2X ENERGY?", "WHY SPRINGS SNAP BACK SO HARD"],
    narrations: [
      "A spring's pull grows in a straight line with stretch, but its stored energy is the area under that line, so it grows with the square of the stretch.",
      "Double the stretch of an ideal spring and the force doubles, while the stored energy becomes four times larger; triple it and the energy is nine times larger.",
    ],
    titlePrefix: "Spring Stretch vs Energy",
    topic: "Hooke's law and elastic potential energy",
  },
  "train-ball-toss": {
    hooks: ["TOSS A BALL ON A MOVING TRAIN", "DOES IT LAND BEHIND YOU?", "STRAIGHT UP, STRAIGHT DOWN?"],
    narrations: [
      "A ball tossed up in a smoothly moving train already shares the train's forward speed, and nothing in the air takes it away, so it lands back in your hand.",
      "Inside the train the ball goes straight up and down; from the platform the same toss is a curve, because both views see the same forward speed.",
    ],
    titlePrefix: "Ball Toss on a Train",
    topic: "inertia, reference frames and projectile motion",
  },
  "disc-vs-ring-ramp": {
    hooks: ["DISC OR RING: WHICH WINS?", "SAME SIZE, DIFFERENT SPEED", "WHY SHAPE BEATS MASS"],
    narrations: [
      "A rolling ring keeps all its mass at the rim, so half its energy goes into spinning and it speeds up more slowly than a solid disc.",
      "Any solid disc beats any ring down the same ramp, whatever their size or mass, because only the shape sets the acceleration.",
    ],
    titlePrefix: "Disc vs Ring",
    topic: "rolling motion, moment of inertia and energy split between spinning and moving",
  },
  "wine-glass-resonance": {
    hooks: ["CAN SOUND SHATTER GLASS?", "THE PITCH THAT BREAKS A GLASS", "WHY ONLY ONE NOTE WORKS"],
    narrations: [
      "A wine glass rim wobbles most at its own natural pitch, so a tone at exactly that pitch pushes it in time and the wobble keeps growing.",
      "A tone at any other pitch pushes out of step, so the rim barely moves, no matter how long it plays.",
    ],
    titlePrefix: "Wine Glass Resonance",
    topic: "resonance, natural frequency and driven oscillation",
  },
  "newtons-cradle-one-ball": {
    hooks: ["WHY DOES ONLY ONE BALL FLY OUT?", "ONE IN, ONE OUT", "WHY NOT TWO BALLS AT HALF SPEED?"],
    narrations: [
      "Drop one ball on a Newton's cradle and one ball leaves the far end, because only that outcome keeps both momentum and energy the same.",
      "Two balls at half speed would carry the same momentum but only half the kinetic energy, so ideal elastic balls cannot do that.",
    ],
    titlePrefix: "Newton's Cradle",
    topic: "conservation of momentum and kinetic energy in elastic collisions",
  },
  "skater-spin-arms": {
    hooks: ["ARMS IN = FASTER SPIN?", "SAME MOMENTUM, FASTER TURN", "WHY SKATERS PULL THEIR ARMS IN"],
    narrations: [
      "Pulling the arms in moves mass closer to the spin axis, lowering the moment of inertia, so the spin rate rises to keep angular momentum the same.",
      "Push the arms back out and the spin slows down again, because the same angular momentum is now spread over a larger moment of inertia.",
    ],
    titlePrefix: "Skater Spin",
    topic: "conservation of angular momentum and moment of inertia",
  },
  "pendulum-mass-period": {
    hooks: ["HEAVY OR LIGHT: WHICH IS FASTER?", "MASS DOESN'T MATTER HERE", "ONLY THE STRING LENGTH COUNTS"],
    narrations: [
      "A heavy and a light pendulum on the same string swing in step, because gravity's extra pull on the heavy one is exactly matched by its extra inertia.",
      "For small swings the period is two pi times the square root of length over g: about two seconds for a one meter string.",
    ],
    titlePrefix: "Heavy vs Light Pendulum",
    topic: "why a pendulum's period depends on length but not mass",
  },
  "moon-jump-height": {
    hooks: ["JUMP ON THE MOON?", "SAME LEGS, 6× HIGHER", "4 SECONDS IN THE AIR"],
    narrations: [
      "The Moon's gravity is about one sixth of Earth's, so the same takeoff speed that lifts you half a meter on Earth lifts you about three meters on the Moon.",
      "Air time also grows six times: about two thirds of a second on Earth, almost four seconds on the Moon, ignoring the weight of a spacesuit.",
    ],
    titlePrefix: "Jumping on the Moon",
    topic: "how jump height and air time scale with surface gravity",
  },
  "bucket-loop-water": {
    hooks: ["BUCKET UPSIDE DOWN?", "WHY THE WATER STAYS IN", "SWING IT TOO SLOW = SPLASH"],
    narrations: [
      "Water stays in an upside-down bucket only if the top speed is at least the square root of gravity times the radius, about two point eight meters per second for an eighty centimeter swing.",
      "Below that speed, gravity pulls the water down faster than the bucket's circular path can follow, and it falls out.",
    ],
    titlePrefix: "Bucket of Water in a Loop",
    topic: "centripetal acceleration and the minimum speed in a vertical circle",
  },
  "braking-distance-squared": {
    hooks: ["2× SPEED = ? STOPPING", "WHY 60 MPH NEEDS 4× THE ROAD", "BRAKING DISTANCE ISN'T LINEAR"],
    narrations: [
      "On a dry road, braking from thirty miles per hour takes about thirteen meters; from sixty it takes about fifty-two — four times as far.",
      "Kinetic energy grows with speed squared, and the brakes must turn all of it into heat, so doubling speed quadruples braking distance.",
    ],
    titlePrefix: "Braking Distance vs Speed",
    topic: "kinetic energy and braking distance (v squared over 2 mu g)",
  },
  "crash-equals-fall": {
    hooks: ["60 MPH INTO A WALL?", "A CRASH IS A FALL", "HOW MANY STORIES IS 60 MPH?"],
    narrations: [
      "Hitting a wall at sixty miles per hour carries the same energy as falling about thirty-seven meters, roughly twelve stories, ignoring air drag.",
      "Drop height is speed squared over twice gravity, so doubling your speed quadruples the fall: one hundred twenty miles per hour is about forty-eight stories.",
    ],
    titlePrefix: "Crash Speed vs Fall Height",
    topic: "kinetic energy and free fall (v squared over 2g)",
  },
  "gravity-tunnel-earth": {
    hooks: ["TUNNEL THROUGH EARTH?", "JUMP IN. WHERE DO YOU END UP?", "42 MINUTES TO THE OTHER SIDE"],
    narrations: [
      "In a uniform-density Earth with no air, a fall through a straight tunnel takes about forty-two minutes; Earth's dense core makes it closer to thirty-eight.",
      "Gravity weakens as you go deeper, so you hit about eight kilometers per second at the center and coast up the other side.",
    ],
    titlePrefix: "Tunnel Through the Earth",
    topic: "simple harmonic motion and gravity inside a planet",
  },
  "ames-window-illusion": {
    hooks: ["CAN YOU SEE IT SPIN 360°?", "WHY YOUR BRAIN BREAKS HERE", "THE AMES WINDOW PARADOX"],
    narrations: [
      "This trapezoid window spins in a full three hundred sixty degree circle — yet your brain forces it to rock back and forth while a rigid rod passes straight through solid bars.",
      "Watch the cyan rod closely: your brain's assumption that windows are rectangular is so strong it overrides physical reality.",
    ],
    titlePrefix: "Ames Window 360° Brain Paradox",
    topic: "the Ames trapezoid window optical illusion and Bayesian perspective priors",
  },
  "necker-cube-illusion": {
    hooks: ["BLINK TO FLIP THIS CUBE", "CYAN FRONT OR MAGENTA FRONT?", "FORCE YOUR BRAIN TO FLIP"],
    narrations: [
      "Focus on the glowing ring inside this orthographic cube and blink once. With zero perspective cues, your visual cortex flips between two equally valid 3D orientations.",
      "Can you hold the cyan face in front for five full seconds before your brain flips it inside out?",
    ],
    titlePrefix: "Necker Cube Bistable Flip",
    topic: "the Necker cube optical illusion and bistable neural adaptation",
  },
};

/**
 * Yayınlanmamış bir sonraki videoyu seçer.
 * - `physics`: Önce 12 farklı mekanikli küratörlü bölümü sırayla verir, sonra 12 mekaniği dönüşümlü sonsuz üretir.
 * - `explainer`: 30 How-It-Works bölümünü sırayla verir (hepsi bitince null döner).
 */
export function pickNextJob(
  channel: ChannelId,
  publishedIds: Set<string>,
  isEligible?: (job: PublishJob) => boolean,
): PublishJob | null {
  if (channel === "explainer") {
    return EXPLAINER_JOBS.find((j) => !publishedIds.has(j.id) && (!isEligible || isEligible(j))) ?? null;
  }

  const curated = CURATED_PHYSICS_JOBS.find((j) => !publishedIds.has(j.id) && (!isEligible || isEligible(j)));
  if (curated) return curated;

  // YouTube Help 1311392 "mass-produced / template" koruması:
  // Sonsuz klon üretici varsayılan olarak KAPALI; yalnız ALLOW_INFINITE_PHYSICS=true ile açılır.
  if (process.env.ALLOW_INFINITE_PHYSICS !== "true") {
    return null;
  }

  let index = CURATED_PHYSICS_JOBS.length;
  while (index < 10_000) {
    const niche = PHYSICS_ROTATION[index % PHYSICS_ROTATION.length];
    const seed = 200 + index;
    const id = `${niche}-seed${seed}`;
    if (!publishedIds.has(id)) {
      const meta = INFINITE_ANGLES[niche];
      const hook = meta.hooks[index % meta.hooks.length];
      const narration = meta.narrations[index % meta.narrations.length];
      const candidate: PublishJob = {
        id,
        channel: "physics",
        niche,
        seed,
        seconds: 24,
        hook,
        narration,
        ...(SILENT_NICHES.has(niche) ? { silent: true } : {}),
        title: `${meta.titlePrefix} — ${hook} #shorts`,
        description: `Deterministic 60fps physics & math visualization exploring ${meta.topic}. Every collision is synthesized in real time.\n\n#shorts #physics #simulation #science`,
        tags: ["physics simulation", "science", "math", niche.replace("-", " "), "shorts"],
        categoryId: "28",
      };
      if (!isEligible || isEligible(candidate)) return candidate;
    }
    index++;
  }
  return null;
}

export type EngagementKit = {
  episodeNumber: number;
  introCta: string;
  optionAKey: string;
  optionBKey: string;
  optionA: string;
  optionB: string;
  pollLine: string;
  commentPrompt: string;
  enrichedDescription: string;
};

export const PHYSICS_LABELS: Record<PhysicsNiche, string> = {
  "physics-ring": "7-Ring Escape",
  "duel-balls": "Chaos Arena Duel",
  "sorting-race": "Sorting Race",
  "marble-drop": "Marble Drop",
  "pendulum-wave": "Pendulum Wave",
  "ball-grow": "Growing Ball",
  "double-pendulum": "Double Pendulum",
  "gravity-orbit": "3-Body Gravity",
  "maze-race": "A* Maze Race",
  "domino-chain": "Giant Dominoes",
  "wave-interference": "Wave Interference",
  "fourier-draw": "Fourier Epicycles",
  "pi-collisions": "Blocks Calculate Pi",
  "brachistochrone": "Fastest Ramp Race",
  "langtons-ant": "Langton's Ant",
  "metronome-sync": "32 Metronomes Sync",
  "monty-hall": "Monty Hall Paradox",
  "gravity-compare": "Moon vs Earth vs Jupiter",
  "giant-vs-swarm": "1 Giant vs 100 Balls",
  "spin-illusion": "Reverse The Spin Illusion",
  "doubling-ladder": "How Many Doublings?",
  "crusher-split": "Pendulum Crusher 2x",
  "black-hole-eat": "Growing Black Hole",
  "gravity-funnel": "3D Gravity Funnel",
  "spiral-escape": "Rainbow Spiral",
  "pendulum-chaos-100": "100 Pendulums Chaos",
  "chladni-sand": "Chladni Sound Sand",
  "gear-gauntlet-1000": "1,000 Balls vs Gears",
  "gyroscope-3d": "3D Gyroscope Precession",
  "galileo-vacuum-drop": "Galileo Vacuum Drop",
  "ames-window-illusion": "Ames Window 360° Illusion",
  "necker-cube-illusion": "Necker Cube Flip Illusion",
  "penny-drop-tower": "Penny Drop From a Skyscraper",
  "falling-elevator-jump": "Falling Elevator Last-Second Jump",
  "earth-stops-spinning": "Earth Stops Spinning",
  "cannon-fire-vs-drop": "Fired vs Dropped Cannonball",
  "gravity-tunnel-earth": "Tunnel Through the Earth",
  "crash-equals-fall": "A 60 mph Crash vs a 12-Story Fall",
  "braking-distance-squared": "Double Speed, Quadruple Braking Distance",
  "bucket-loop-water": "Bucket of Water in a Vertical Loop",
  "moon-jump-height": "Jumping on the Moon vs Earth",
  "pendulum-mass-period": "Heavy vs Light Pendulum",
  "skater-spin-arms": "Skater Spin: Arms In vs Out",
  "newtons-cradle-one-ball": "Newton's Cradle: Why Only One Ball",
  "wine-glass-resonance": "Sound vs Wine Glass: Resonance",
  "disc-vs-ring-ramp": "Disc vs Ring Rolling Race",
  "train-ball-toss": "Ball Toss on a Moving Train",
  "spring-stretch-energy": "Spring Stretch vs Energy",
  "seesaw-torque": "Seesaw Torque Balance",
  "anchor-pool-level": "Anchor Overboard",
  "throw-angle-45": "Best Throwing Angle",
  "skydiver-terminal": "Skydiver Terminal Velocity",
  "thunder-delay": "Flash-to-Bang",
  "crumple-zone": "Crumple Zone",
  "siren-doppler": "Siren Doppler",
  "tablecloth-yank": "Tablecloth Yank",
  "orbit-falling": "Orbit Falling",
  "magnus-curve": "Magnus Curve",
  "ladder-slip": "Ladder Slip",
  "curve-grip": "Curve Grip",
  "tightrope-pole": "Tightrope Pole",
  "ship-float": "Ship Float",
  "straw-pressure": "Straw Pressure",
  "door-torque": "Door Torque",
  "ice-floats": "Ice Floats",
  "hammer-impact": "Hammer Impact",
  "cloud-vs-raindrop": "Cloud vs Raindrop",
  "skier-tuck": "Skier Tuck",
  "bent-straw": "Bent Straw",
  "rubber-vs-clay": "Rubber vs Clay",
  "rubber-band-snap": "Rubber Band",
  "magnifier-leaf": "Magnifier",
  "balloon-static": "Balloon",
  "bike-self-stable": "Riderless Bike",
  "swing-pump": "Swing",
  "bus-brake-inertia": "Bus Inertia",
  "mountain-boiling-point": "Mountain Boil",
  "whip-crack-sonic-boom": "Whip Sonic Boom",
  "kettle-whistle-vortex": "Kettle Whistle",
  "static-vs-rolling-car": "Push vs Roll",
  "spinning-egg-raw-vs-boiled": "Raw vs Boiled Egg",
  "paper-fold-moon": "42 Folds Moon",
};

const PHYSICS_CTAS: Record<PhysicsNiche, string> = {
  "physics-ring": "PREDICT: WILL IT BREAK RING 7?",
  "duel-balls": "PICK YOUR COLOR: CYAN OR MAGENTA?",
  "sorting-race": "GUESS WHICH ALGORITHM WINS",
  "marble-drop": "PICK YOUR WINNING MARBLE COLOR",
  "pendulum-wave": "WATCH UNTIL THE FINAL SYNC",
  "ball-grow": "GUESS HOW MANY BOUNCES IT TAKES",
  "double-pendulum": "SPOT THE EXACT MOMENT CHAOS HITS",
  "gravity-orbit": "WAIT FOR THE GRAVITY SLINGSHOT",
  "maze-race": "CAN BLIND SEARCH BEAT A* AI?",
  "domino-chain": "WAIT FOR THE FINAL MONOLITH",
  "wave-interference": "WAIT FOR PERFECT RESONANCE",
  "fourier-draw": "GUESS THE SHAPE BEFORE 50%",
  "pi-collisions": "WATCH THE CLACK COUNTER",
  "brachistochrone": "WHICH RAMP WINS? PICK A COLOR",
  "langtons-ant": "WAIT FOR THE HIGHWAY TO APPEAR",
  "metronome-sync": "WATCH ALL 32 LOCK TOGETHER",
  "monty-hall": "WOULD YOU SWITCH OR STAY?",
  "gravity-compare": "WATCH ALL 3 PLANETS AT ONCE",
  "giant-vs-swarm": "COUNT THE ELASTIC COLLISIONS",
  "spin-illusion": "CAN YOU FLIP IT BOTH WAYS?",
  "doubling-ladder": "GUESS THE NUMBER BEFORE IT LANDS",
  "crusher-split": "GUESS HOW MANY BALLS BREAK THE FLOOR",
  "black-hole-eat": "WILL EVEN ONE ORBIT SURVIVE?",
  "gravity-funnel": "WAIT FOR THE WORMHOLE THROAT",
  "spiral-escape": "WAIT FOR THE CORE EXPLOSION",
  "pendulum-chaos-100": "SPOT THE EXACT SECOND IT SPLITS",
  "chladni-sand": "WAIT FOR 4,096 HZ GEOMETRY",
  "gear-gauntlet-1000": "GUESS HOW MANY REACH THE VAULT",
  "gyroscope-3d": "WATCH GRAVITY BEND 90 DEGREES",
  "galileo-vacuum-drop": "WATCH 0.00 ATM VACUUM IMPACT",
  "ames-window-illusion": "CAN YOU SEE IT SPIN 360°?",
  "necker-cube-illusion": "BLINK ONCE TO FLIP THIS CUBE",
  "penny-drop-tower": "GUESS THE SPEED BEFORE IT LANDS",
  "falling-elevator-jump": "WOULD YOU JUMP? GUESS FIRST",
  "earth-stops-spinning": "GUESS HOW FAST YOU WOULD SLIDE",
  "cannon-fire-vs-drop": "GUESS WHICH ONE LANDS FIRST",
  "gravity-tunnel-earth": "GUESS HOW LONG THE TRIP TAKES",
  "crash-equals-fall": "GUESS THE FALL HEIGHT FOR YOUR SPEED",
  "braking-distance-squared": "GUESS HOW FAR 60 MPH NEEDS TO STOP",
  "bucket-loop-water": "GUESS THE SPEED THAT KEEPS YOU DRY",
  "moon-jump-height": "GUESS YOUR MOON JUMP HEIGHT",
  "pendulum-mass-period": "GUESS WHICH PENDULUM WINS",
  "skater-spin-arms": "GUESS HOW MUCH FASTER IT SPINS",
  "newtons-cradle-one-ball": "GUESS HOW MANY BALLS FLY OUT",
  "wine-glass-resonance": "GUESS WHICH TONE BREAKS IT",
  "disc-vs-ring-ramp": "GUESS WHICH ONE ROLLS FASTER",
  "train-ball-toss": "GUESS WHERE THE BALL LANDS",
  "spring-stretch-energy": "GUESS THE STORED ENERGY",
  "seesaw-torque": "GUESS WHO TIPS THE SEESAW",
  "anchor-pool-level": "GUESS WHERE THE WATER GOES",
  "throw-angle-45": "GUESS THE WINNING ANGLE",
  "skydiver-terminal": "GUESS THE TOP SPEED",
  "thunder-delay": "GUESS THE DISTANCE",
  "crumple-zone": "GUESS THE FORCE",
  "siren-doppler": "GUESS THE PITCH",
  "tablecloth-yank": "GUESS THE SLIDE",
  "orbit-falling": "GUESS THE SPEED",
  "magnus-curve": "GUESS THE SIDE",
  "ladder-slip": "GUESS THE ANGLE",
  "curve-grip": "GUESS THE SPEED",
  "tightrope-pole": "GUESS THE TIME",
  "ship-float": "GUESS IF IT FLOATS",
  "straw-pressure": "GUESS THE MAX HEIGHT",
  "door-torque": "GUESS THE FORCE",
  "ice-floats": "GUESS HOW MUCH IS HIDDEN",
  "hammer-impact": "GUESS THE FORCE",
  "cloud-vs-raindrop": "GUESS HOW FAST RAIN FALLS",
  "skier-tuck": "GUESS THE SPEED GAIN",
  "bent-straw": "GUESS WHERE IT REALLY IS",
  "rubber-vs-clay": "GUESS WHICH ONE BOUNCES",
  "rubber-band-snap": "GUESS WHAT'S INSIDE",
  "magnifier-leaf": "GUESS HOW MUCH HOTTER",
  "balloon-static": "TRY IT AT HOME",
  "bike-self-stable": "GUESS: WILL IT FALL?",
  "swing-pump": "GUESS WHEN TO STAND UP",
  "bus-brake-inertia": "GUESS WHAT STOPS YOU",
  "mountain-boiling-point": "GUESS THE BOIL TEMP",
  "whip-crack-sonic-boom": "GUESS THE TIP SPEED",
  "kettle-whistle-vortex": "GUESS WHAT VIBRATES",
  "static-vs-rolling-car": "GUESS THE ROLLING FORCE",
  "spinning-egg-raw-vs-boiled": "GUESS WHICH EGG RESTARTS",
  "paper-fold-moon": "GUESS HOW MANY FOLDS TO MOON",
};

function formatEpisodeLabel(slug: string): string {
  return slug
    .split("-")
    .map((w) => (w === "mri" || w === "gps" || w === "qr" ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
    .join(" ");
}

/**
 * Her video için etkileşim & algoritma güçlendirme paketi üretir:
 * - İlk 3 sn tahmin/yorum CTA'sı
 * - Son 3 sn A) / B) sonraki video oylaması
 * - Instagram otomatik ilk yorum + YouTube açıklama anketi
 * - Clear Mechanics seri bölüm numarası (EP. 03 vb.)
 */
/**
 * Anketi yalnız YAYINLANABİLİR işlerden kurmak için bağlam: izleyiciye sunulan her şık, kazanırsa
 * gerçekten yayınlanabilmeli (3D kapısı + policy). Verilmezse eski (sabit sıra) davranış korunur.
 */
export type PollContext = {
  publishedIds: Set<string>;
  isEligible: (candidate: PublishJob) => boolean;
};

/** Ankette sunulabilecek ilk 2 farklı uygun şıkkı (anahtar + iş) sıradaki işlerden seçer. */
function pickEligiblePollKeys(job: PublishJob, ctx: PollContext): string[] {
  const keys: string[] = [];
  const takenIds = new Set<string>([job.id]);
  if (job.channel === "physics") {
    const idx = PHYSICS_ROTATION.indexOf(job.niche);
    for (let o = 1; o < PHYSICS_ROTATION.length && keys.length < 2; o++) {
      const key = PHYSICS_ROTATION[(idx + o) % PHYSICS_ROTATION.length];
      if (key === job.niche) continue;
      const cand = pickJobByKey("physics", key, ctx.publishedIds);
      if (cand && !takenIds.has(cand.id) && ctx.isEligible(cand)) {
        keys.push(key);
        takenIds.add(cand.id);
      }
    }
    return keys;
  }
  const epIdx = Math.max(0, EXPLAINER_JOBS.findIndex((e) => e.id === job.id));
  for (let o = 1; o < EXPLAINER_JOBS.length && keys.length < 2; o++) {
    const cand = EXPLAINER_JOBS[(epIdx + o) % EXPLAINER_JOBS.length];
    if (!ctx.publishedIds.has(cand.id) && !takenIds.has(cand.id) && ctx.isEligible(cand)) {
      keys.push(cand.episode);
      takenIds.add(cand.id);
    }
  }
  return keys;
}

export function getEngagementKit(job: PublishJob, pollCtx?: PollContext): EngagementKit {
  const pollKeys = pollCtx ? pickEligiblePollKeys(job, pollCtx) : null;
  if (pollKeys && pollKeys.length < 2) {
    // Kazanırsa yayınlanabilecek 2 şık yok → izleyiciye tutulamayacak söz verme: anket yok.
    const commentPrompt = "What should we simulate next? Tell us below & Subscribe so you don't miss it! 🔔";
    return {
      episodeNumber: job.channel === "physics" ? Math.max(1, job.seed - 100) : Math.max(1, EXPLAINER_JOBS.findIndex((e) => e.id === job.id) + 1),
      introCta: job.channel === "physics" ? PHYSICS_CTAS[job.niche] : `EP. ${String(Math.max(1, EXPLAINER_JOBS.findIndex((e) => e.id === job.id) + 1)).padStart(2, "0")}`,
      optionAKey: "",
      optionBKey: "",
      optionA: "",
      optionB: "",
      pollLine: "",
      commentPrompt,
      enrichedDescription: `${job.description}\n\n${commentPrompt}`,
    };
  }
  if (job.channel === "physics") {
    const idx = PHYSICS_ROTATION.indexOf(job.niche);
    const keyA = (pollKeys?.[0] as PhysicsNiche | undefined) ?? PHYSICS_ROTATION[(idx + 1) % PHYSICS_ROTATION.length];
    const keyB = (pollKeys?.[1] as PhysicsNiche | undefined) ?? PHYSICS_ROTATION[(idx + 3) % PHYSICS_ROTATION.length];
    const optA = PHYSICS_LABELS[keyA];
    const optB = PHYSICS_LABELS[keyB];
    const pollLine = `A) ${optA}  •  B) ${optB}`;
    const commentPrompt = `VOTE NEXT SIMULATION 👇\nA) ${optA}\nB) ${optB}\nComment A or B & Subscribe so you don't miss the winner! 🔔`;
    const enrichedDescription = `${job.description}\n\n${commentPrompt}`;
    const epNum = Math.max(1, job.seed - 100);
    return {
      episodeNumber: epNum,
      introCta: PHYSICS_CTAS[job.niche],
      optionAKey: keyA,
      optionBKey: keyB,
      optionA: optA,
      optionB: optB,
      pollLine,
      commentPrompt,
      enrichedDescription,
    };
  }

  const epIdx = Math.max(0, EXPLAINER_JOBS.findIndex((e) => e.id === job.id));
  const nextA = (pollKeys && EXPLAINER_JOBS.find((e) => e.episode === pollKeys[0])) || EXPLAINER_JOBS[(epIdx + 1) % EXPLAINER_JOBS.length];
  const nextB = (pollKeys && EXPLAINER_JOBS.find((e) => e.episode === pollKeys[1])) || EXPLAINER_JOBS[(epIdx + 2) % EXPLAINER_JOBS.length];
  const optA = formatEpisodeLabel(nextA.episode);
  const optB = formatEpisodeLabel(nextB.episode);
  const pollLine = `A) ${optA}  •  B) ${optB}`;
  const commentPrompt = `VOTE NEXT EPISODE 👇\nA) ${optA}\nB) ${optB}\nComment A or B & Subscribe so you don't miss the winner! 🔔`;
  const enrichedDescription = `${job.description}\n\n${commentPrompt}`;
  return {
    episodeNumber: epIdx + 1,
    introCta: `EP. ${String(epIdx + 1).padStart(2, "0")}`,
    optionAKey: nextA.episode,
    optionBKey: nextB.episode,
    optionA: optA,
    optionB: optB,
    pollLine,
    commentPrompt,
    enrichedDescription,
  };
}

/**
 * Yorum oylamasından kazanan A veya B anahtarına göre bir sonraki yayını öne alır.
 * - `explainer`: o bölüm henüz yayınlanmadıysa onu döndürür.
 * - `physics`: o nişin küratörlü bölümü yayınlanmadıysa onu, yayınlandıysa yeni seed ile taze bir bölüm üretir.
 */
export function pickJobByKey(
  channel: ChannelId,
  key: string,
  publishedIds: Set<string>,
): PublishJob | null {
  if (channel === "explainer") {
    return EXPLAINER_JOBS.find((j) => j.episode === key && !publishedIds.has(j.id)) ?? null;
  }

  if (!PHYSICS_ROTATION.includes(key as PhysicsNiche)) return null;
  const niche = key as PhysicsNiche;
  const curated = CURATED_PHYSICS_JOBS.find((j) => j.niche === niche && !publishedIds.has(j.id));
  if (curated) return curated;

  // Klon üretici kapalıyken oylama da onu açamaz (YouTube Help 1311392 koruması).
  if (process.env.ALLOW_INFINITE_PHYSICS !== "true") return null;

  for (let seed = 300; seed < 9000; seed++) {
    const id = `${niche}-seed${seed}`;
    if (!publishedIds.has(id)) {
      const meta = INFINITE_ANGLES[niche];
      const hook = meta.hooks[seed % meta.hooks.length];
      const narration = meta.narrations[seed % meta.narrations.length];
      return {
        id,
        channel: "physics",
        niche,
        seed,
        seconds: 24,
        hook,
        narration,
        title: `${meta.titlePrefix}: ${hook} #shorts`.slice(0, 100),
        description: `Requested by your comments! Deterministic 60fps visualization exploring ${meta.topic}.\n\n#shorts #physics #simulation #science`,
        tags: ["physics simulation", "science", "math", niche.replace("-", " "), "shorts"],
        categoryId: "28",
      };
    }
  }
  return null;
}
