import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { deleteOldRooms } from "../scripts/delete-old-rooms.mjs";

const project = process.env.GCLOUD_PROJECT || "demo-agile-team-poker";
const host = `http://${process.env.FIRESTORE_EMULATOR_HOST || "127.0.0.1:8080"}`;
const DB = `projects/${project}/databases/(default)`;
const token = "owner"; // the emulator's rules-bypassing token
const LONG_AGO = "2020-01-01T00:00:00Z";

const save = async (path, fields = {}) => {
  const response = await fetch(`${host}/v1/${DB}/documents/${path}`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ fields }),
  });
  assert.equal(response.status, 200, await response.text());
};
const exists = async (path) => {
  const response = await fetch(`${host}/v1/${DB}/documents/${path}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.status === 200;
};
const pause = () => new Promise((resolve) => setTimeout(resolve, 50));

const contents = (room) => [
  `rooms/${room}`,
  `rooms/${room}/players/ana`,
  `rooms/${room}/rounds/r1`,
  `rooms/${room}/rounds/r1/votes/ana`,
  `rooms/${room}/rounds/r1/voted/ana`,
];
const saveRoom = async (room, createdAt = LONG_AGO) => {
  for (const path of contents(room)) {
    await save(path, { createdAt: { timestampValue: createdAt } });
  }
};
const remaining = async (room) =>
  (await Promise.all(contents(room).map(exists))).filter(Boolean).length;

let cutoff;
beforeEach(async () => {
  await fetch(`${host}/emulator/v1/${DB}/documents`, { method: "DELETE" });
  await saveRoom("abandoned");
  await save("limits/ana", { lastRoomAt: { timestampValue: LONG_AGO } });
  await pause();
  cutoff = new Date();
  await pause();
  // Created long ago but used after the cutoff, and created after the cutoff.
  await saveRoom("active");
  await saveRoom("new", new Date().toISOString());
  await save("limits/bob", {
    lastRoomAt: { timestampValue: new Date().toISOString() },
  });
});

test("deletes abandoned rooms completely and nothing else", async () => {
  const result = await deleteOldRooms({ project, token, host, cutoff });
  assert.deepEqual(result, { rooms: 1, limits: 1 });
  assert.equal(await remaining("abandoned"), 0);
  assert.equal(await remaining("active"), 5);
  assert.equal(await remaining("new"), 5);
  assert.equal(await exists("limits/ana"), false);
  assert.equal(await exists("limits/bob"), true);
});

test("a dry run only counts", async () => {
  const result = await deleteOldRooms({ project, token, host, cutoff, dryRun: true });
  assert.deepEqual(result, { rooms: 1, limits: 1 });
  assert.equal(await remaining("abandoned"), 5);
  assert.equal(await exists("limits/ana"), true);
});

test("fails loudly when access is refused", async () => {
  const encode = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
  const user = { sub: "ana", user_id: "ana", aud: project, iat: 0, exp: 9999999999 };
  const userToken = `${encode({ alg: "none" })}.${encode(user)}.`;
  await assert.rejects(
    deleteOldRooms({ project, token: userToken, host, cutoff }),
    /Firestore 403/
  );
  assert.equal(await remaining("abandoned"), 5);
});
