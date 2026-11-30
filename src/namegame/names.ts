/**
 * "Your Name in 3D" — comment tally. Only real given names from a curated allow-list are counted
 * (blocks slurs, brands, celebrities, politicians, spam), one vote per commenter.
 */
const RAW = `
James John Robert Michael William David Richard Joseph Thomas Charles Christopher Daniel Matthew Anthony Mark Donald Steven Paul
Andrew Joshua Kenneth Kevin Brian George Timothy Ronald Edward Jason Jeffrey Ryan Jacob Gary Nicholas Eric Jonathan Stephen Larry
Justin Scott Brandon Benjamin Samuel Gregory Alexander Frank Patrick Raymond Jack Dennis Jerry Tyler Aaron Jose Adam Nathan Henry
Douglas Zachary Peter Kyle Ethan Walter Noah Jeremy Christian Keith Roger Terry Gerald Harold Sean Austin Carl Arthur Lawrence Dylan
Jesse Jordan Bryan Billy Joe Bruce Gabriel Logan Albert Willie Alan Juan Wayne Elijah Randy Roy Vincent Ralph Eugene Russell Bobby
Mason Philip Louis Liam Lucas Oliver Leo Max Owen Caleb Isaac Hunter Luke Jayden Aiden Carter Wyatt Grayson Levi Sebastian Mateo
Ezra Hudson Theo Asher Leon Felix Hugo Oscar Arlo Finn Jake Tom Tim Sam Ben Dan Nick Mike Chris Alex Matt Josh Andy Tony Rob Will
Mary Patricia Jennifer Linda Elizabeth Barbara Susan Jessica Sarah Karen Lisa Nancy Betty Margaret Sandra Ashley Kimberly Emily Donna
Michelle Carol Amanda Dorothy Melissa Deborah Stephanie Rebecca Sharon Laura Cynthia Kathleen Amy Angela Shirley Anna Brenda Pamela
Emma Nicole Helen Samantha Katherine Christine Debra Rachel Carolyn Janet Catherine Maria Heather Diane Ruth Julie Olivia Joyce
Virginia Victoria Kelly Lauren Christina Joan Evelyn Judith Megan Andrea Cheryl Hannah Jacqueline Martha Gloria Teresa Ann Sara
Madison Frances Kathryn Janice Jean Abigail Alice Julia Judy Sophia Grace Denise Amber Doris Marilyn Danielle Beverly Isabella Theresa
Diana Natalie Brittany Charlotte Marie Kayla Alexis Lori Ava Mia Amelia Harper Ella Chloe Lily Zoe Nora Ellie Stella Hazel Aurora
Luna Layla Riley Aria Scarlett Penelope Camila Mila Avery Sofia Eleanor Violet Ivy Ruby Lucy Sadie Maya Leah Willow Naomi Jasmine Eva
Anna Kate Jane Rose Jess Amy Kim Ellen Megan Molly Holly Paige Jenna Sophie Freya Isla Poppy Daisy Millie Evie Phoebe Erin Niamh
Mehmet Mustafa Ahmet Ali Hasan Huseyin Ibrahim Ismail Osman Yusuf Murat Omer Ramazan Halil Suleyman Abdullah Mahmut Recep Emre Burak
Can Cem Kemal Serkan Volkan Onur Baris Hakan Kaan Berk Arda Efe Eren Emir Yigit Kerem Mert Deniz Doruk Alp Batu Tolga Ugur Selim Furkan
Enes Kadir Kaya Dogukan Oguz Umut Cenk Sinan Gokhan Tuncay Erkan Ercan Fatih Serdar Taner Levent Engin Bora Kubilay Koray Tarik
Ayse Fatma Emine Hatice Zeynep Elif Meryem Sultan Hacer Hanife Merve Busra Esra Ebru Ozlem Gul Seda Derya Aylin Asli Burcu Ceren
Defne Ecrin Eylul Nehir Azra Ela Asya Irem Melis Selin Sude Yagmur Damla Dilara Nisan Ipek Pinar Gizem Tugba Sibel Songul Canan
Gamze Leyla Lale Nur Nazli Duygu Cansu Simge Hande Tuba Ozge Beyza Kubra Rabia Sevgi Buse Cagla
Juan Carlos Luis Javier Miguel Alejandro Diego Pablo Sergio Jorge Rafael Fernando Ricardo Andres Manuel Antonio Francisco Mario
Santiago Matias Nicolas Emilio Hector Ramon Raul Ruben Cristian Ivan Marco Marcos Lorenzo Paolo Giovanni Luca Matteo Alessandro
Lucia Valentina Martina Paula Daniela Valeria Gabriela Fernanda Carmen Isabel Elena Rosa Ana Laura Camila Ximena Renata Paola Mariana
Pierre Jean Louis Antoine Julien Mathieu Nicolas Thomas Hugo Lucas Camille Chloe Manon Ines Louise Juliette Clara Lea Margaux Celine
Hans Lukas Jonas Felix Paul Finn Elias Moritz Niklas Jan Tim Leon Anna Lena Lea Hannah Mia Emilia Marie Lina Johanna Greta Frieda
Mohammed Muhammad Ahmed Omar Youssef Khaled Hamza Karim Bilal Tariq Hassan Amir Rami Samir Nabil Fatima Aisha Mariam Layla Nour Salma
Sara Yasmin Huda Amina Lina Rania Dina Reem Hiba Zara Aryan Arjun Rohan Rahul Vikram Ravi Raj Amit Karan Aditya Priya Ananya Diya
Kavya Neha Pooja Riya Sneha Ishaan Kabir Vivaan Sai Anika Ivan Dmitri Sergei Nikolai Alexei Andrei Olga Natasha Anastasia Svetlana
Irina Katya Yuki Hiro Kenji Haruto Sakura Hana Mei Jun Min Ji Hyun Seo Kai Noa Rio Ren Sora Yuna Lin Wei Chen Li Ming
`;

/** Top-100 US baby names (SSA, recent years), most popular first — kickoff picks come from here. */
export const US_TOP_NAMES = `
Liam Olivia Noah Emma Oliver Charlotte James Amelia Elijah Sophia William Mia Henry Isabella Lucas Ava Benjamin Evelyn Theodore Luna
Mateo Harper Levi Sofia Sebastian Camila Daniel Eleanor Jack Elizabeth Michael Violet Alexander Scarlett Owen Emily Asher Hazel Samuel Lily
Ethan Gianna Leo Aurora Jackson Penelope Mason Aria Ezra Nora John Chloe Hudson Ellie Luca Mila Aiden Avery Joseph Layla David Abigail
Jacob Ella Logan Isla Luke Eliana Julian Nova Gabriel Madison Grayson Zoe Wyatt Ivy Matthew Grace Maverick Lucy Dylan Willow Isaac Emilia
Elias Riley Anthony Naomi Thomas Victoria
`.split(/\s+/).filter(Boolean);

export const NAME_ALLOWLIST: ReadonlySet<string> = new Set(
  (RAW + " " + US_TOP_NAMES.join(" ")).split(/\s+/).map((n) => n.trim().toLowerCase()).filter((n) => n.length >= 2),
);

const TR_FOLD: Record<string, string> = { ç: "c", ğ: "g", ı: "i", İ: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" };
/** Lowercase + strip diacritics (Ayşe → ayse, José → jose) so spellings vote for the same name. */
export function foldName(s: string): string {
  return s
    .replace(/[çğıİöşüâîû]/gi, (c) => TR_FOLD[c.toLowerCase()] ?? TR_FOLD[c] ?? c)
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();
}

/**
 * Extracts the voted name from a comment. Accepts short comments only (≤ 4 words) so that ordinary
 * sentences mentioning a name don't count: "Lisa", "LISA!!", "Do Lisa 🙏", "my name is Lisa".
 */
export function extractVotedName(text: string): string | null {
  return extractVote(text)?.name ?? null;
}

/** Same as extractVotedName but also returns the commenter's original spelling (Ayşe, José). */
export function extractVote(text: string): { name: string; original: string } | null {
  const cleaned = text.replace(/[^\p{L}\s'-]/gu, " ").replace(/\s+/g, " ").trim();
  if (!cleaned) return null;
  const words = cleaned.split(" ");
  if (words.length > 4) return null;
  for (const w of words) {
    const bare = w.replace(/['-]/g, "");
    const f = foldName(bare);
    if (NAME_ALLOWLIST.has(f)) return { name: f, original: bare.charAt(0).toUpperCase() + bare.slice(1).toLowerCase() };
  }
  return null;
}

export type Vote = { author: string; text: string; at?: string };
export type TallyResult = {
  winner: string | null;
  /** Most common original spelling of the winner, uppercased for the 3D render (AYŞE, JOSÉ). */
  display: string | null;
  votes: number;
  ranking: Array<{ name: string; votes: number }>;
};

/** One vote per author (their latest valid name), excluded names skipped, ties → alphabetical (deterministic). */
export function tallyNames(votes: Vote[], exclude: Iterable<string> = []): TallyResult {
  const ex = new Set([...exclude].map(foldName));
  const byAuthor = new Map<string, { name: string; original: string; at: number }>();
  for (const v of votes) {
    const vote = extractVote(v.text);
    if (!vote || ex.has(vote.name) || !v.author) continue;
    const at = v.at ? Date.parse(v.at) || 0 : 0;
    const prev = byAuthor.get(v.author);
    if (!prev || at >= prev.at) byAuthor.set(v.author, { ...vote, at });
  }
  const counts = new Map<string, number>();
  for (const { name } of byAuthor.values()) counts.set(name, (counts.get(name) ?? 0) + 1);
  const ranking = [...counts.entries()].map(([name, n]) => ({ name, votes: n })).sort((a, b) => b.votes - a.votes || a.name.localeCompare(b.name));
  const winner = ranking[0]?.name ?? null;
  let display: string | null = null;
  if (winner) {
    const spell = new Map<string, number>();
    for (const v of byAuthor.values()) if (v.name === winner) spell.set(v.original, (spell.get(v.original) ?? 0) + 1);
    display = [...spell.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0][0].toUpperCase();
  }
  return { winner, display, votes: ranking[0]?.votes ?? 0, ranking };
}

/**
 * Kickoff pick: the American name used LEAST in the given comments (ties → the least popular of the
 * US top-100), skipping names already featured. Makes the first video feel specific and fair.
 */
export function leastUsedAmericanName(votes: Vote[], exclude: Iterable<string> = []): { name: string; display: string; mentions: number } {
  const ex = new Set([...exclude].map(foldName));
  const counts = new Map<string, number>();
  for (const v of votes) {
    const n = extractVotedName(v.text);
    if (n) counts.set(n, (counts.get(n) ?? 0) + 1);
  }
  let best: { name: string; display: string; mentions: number } | null = null;
  for (let i = US_TOP_NAMES.length - 1; i >= 0; i--) {
    const f = foldName(US_TOP_NAMES[i]);
    if (ex.has(f)) continue;
    const c = counts.get(f) ?? 0;
    if (!best || c < best.mentions) best = { name: f, display: US_TOP_NAMES[i].toUpperCase(), mentions: c };
  }
  return best ?? { name: "victoria", display: "VICTORIA", mentions: 0 };
}
