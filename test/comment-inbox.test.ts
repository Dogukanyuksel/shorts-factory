import assert from "node:assert/strict";
import { test } from "node:test";
import { addToInbox, emptyInbox, mergeInbox, pendingEntries, processedIdsFromLessons, type InboxEntry } from "../src/comment-inbox.js";

function entry(id: string, at: string, likes = 0): InboxEntry {
  return { id, platform: "youtube", channel: "explainer", videoId: "v1", jobId: "job", title: "T", text: `text ${id}`, likes, commentedAt: at, seenAt: at };
}

test("addToInbox: aynı yorum iki kez eklenmez, beğeni güncellenir", () => {
  const inbox = emptyInbox();
  assert.equal(addToInbox(inbox, entry("yt:a", "2026-12-10T00:00:00Z", 1)), true);
  assert.equal(addToInbox(inbox, entry("yt:a", "2026-12-10T00:00:00Z", 5)), false);
  assert.equal(inbox.entries.length, 1);
  assert.equal(inbox.entries[0].likes, 5);
});

test("addToInbox: uzun metin kırpılır", () => {
  const inbox = emptyInbox();
  addToInbox(inbox, { ...entry("yt:long", "2026-12-10T00:00:00Z"), text: "x".repeat(5000) });
  assert.equal(inbox.entries[0].text.length, 1000);
});

test("mergeInbox: iki kopyanın birleşimi hiçbir yorumu kaybetmez ve zamana göre sıralar", () => {
  const remote = { entries: [entry("yt:b", "2026-12-11T00:00:00Z"), entry("yt:a", "2026-12-10T00:00:00Z")] };
  const local = { entries: [entry("yt:a", "2026-12-10T00:00:00Z", 3), entry("yt:c", "2026-12-12T00:00:00Z")] };
  const merged = mergeInbox(remote, local);
  assert.deepEqual(merged.entries.map((e) => e.id), ["yt:a", "yt:b", "yt:c"]);
  assert.equal(merged.entries[0].likes, 3);
});

test("processedIdsFromLessons + pendingEntries: LESSONS.md'de işlenenler listelenmez", () => {
  const inbox = mergeInbox({}, { entries: [entry("yt:Ugx1-a", "2026-12-10T00:00:00Z"), entry("ig:178", "2026-12-11T00:00:00Z")] });
  const processed = processedIdsFromLessons("## D1\nprocessed: yt:Ugx1-a\n");
  assert.deepEqual(pendingEntries(inbox, processed).map((e) => e.id), ["ig:178"]);
});
