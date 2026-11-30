import { test } from "node:test";
import assert from "node:assert/strict";
import { extractVotedName, foldName, leastUsedAmericanName, tallyNames } from "../src/namegame/names.js";
import { buildNameDescription, buildNameTitle, featuredNames, isNameGameActive, nameVideosToday, type NameState } from "../src/publish-namegame.js";

test("isim çıkarma: kısa yorumlar, gerçek isimler, aksan katlama", () => {
  assert.equal(extractVotedName("Lisa"), "lisa");
  assert.equal(extractVotedName("LISA!!! 🙏"), "lisa");
  assert.equal(extractVotedName("do Ayşe please"), "ayse");
  assert.equal(extractVotedName("my name is José"), "jose");
  assert.equal(extractVotedName("I really love this video so much John"), null);
  assert.equal(extractVotedName("Elon"), null);
  assert.equal(extractVotedName("first"), null);
  assert.equal(foldName("Çağla"), "cagla");
});

test("sayım: kişi başı 1 oy, daha önce yapılan isim hariç, en yaygın yazım gösterilir", () => {
  const r = tallyNames([
    { author: "a", text: "Ayşe" }, { author: "b", text: "ayse" }, { author: "c", text: "AYŞE" },
    { author: "d", text: "John" }, { author: "d", text: "John" }, { author: "e", text: "John" },
    { author: "f", text: "Lisa" },
  ]);
  assert.equal(r.winner, "ayse");
  assert.equal(r.display, "AYŞE");
  assert.equal(r.votes, 3);
  assert.equal(r.ranking.find((x) => x.name === "john")?.votes, 2);
  assert.equal(tallyNames([{ author: "a", text: "Ayşe" }, { author: "b", text: "Lisa" }], ["ayse"]).winner, "lisa");
  assert.equal(tallyNames([]).winner, null);
});

test("başlık ≤50, açıklama abonelik/takip ŞART koşmaz (YouTube fake-engagement politikası)", () => {
  for (const ch of ["physics", "explainer"] as const) for (let i = 0; i < 3; i++) assert.ok(buildNameTitle(ch, "MUHAMMEDALI", i).length <= 50);
  for (const pf of ["youtube", "instagram"] as const) {
    const d = buildNameDescription("LISA", 12, pf, "Kinetic Lab HQ");
    assert.match(d, /counted automatically/);
    assert.ok(!/must (subscribe|follow)|only (subscribers|followers)|required/i.test(d));
    assert.ok(d.includes("LISA"));
  }
});

test("günlük sayaç ve platform başına yapılmış isimler", () => {
  const st: NameState = { published: [
    { id: "1", channel: "physics", platform: "youtube", name: "lisa", display: "LISA", votes: 3, videoId: "v", url: "", publishedAt: "2026-12-01T19:10:00Z" },
    { id: "2", channel: "physics", platform: "instagram", name: "john", display: "JOHN", votes: 2, videoId: "", url: "", publishedAt: "2026-12-01T19:12:00Z" },
  ] };
  assert.equal(nameVideosToday(st, "physics", new Date("2026-12-01T22:00:00Z")), 1);
  assert.equal(nameVideosToday(st, "physics", new Date("2026-12-02T14:00:00Z")), 0);
  assert.deepEqual(featuredNames(st, "physics", "youtube"), ["lisa"]);
  assert.deepEqual(featuredNames(st, "physics", "instagram"), ["john"]);
});

test("kickoff: bugünkü yorumlarda en az kullanılan Amerikan ismi (yapılmışlar hariç)", () => {
  const k = leastUsedAmericanName([{ author: "a", text: "Victoria" }, { author: "b", text: "Thomas" }]);
  assert.equal(k.mentions, 0);
  assert.notEqual(k.name, "victoria");
  assert.equal(k.display, k.display.toUpperCase());
  const k2 = leastUsedAmericanName([], ["victoria", "thomas"]);
  assert.ok(!["victoria", "thomas"].includes(k2.name));
});

test("isim oyunu penceresi: auto = tatil dönemi, sonra anlatımlı içeriğe dönüş", () => {
  assert.equal(isNameGameActive({ NAME_GAME_MODE: "auto" }, new Date("2026-12-15T12:00:00Z")), true);
  assert.equal(isNameGameActive({ NAME_GAME_MODE: "auto" }, new Date("2027-01-10T12:00:00Z")), false);
  assert.equal(isNameGameActive({}, new Date("2026-12-15T12:00:00Z")), false);
  assert.equal(isNameGameActive({ NAME_GAME_MODE: "on" }, new Date("2027-03-01T12:00:00Z")), true);
  assert.equal(isNameGameActive({ NAME_GAME_MODE: "off" }, new Date("2026-12-15T12:00:00Z")), false);
});
