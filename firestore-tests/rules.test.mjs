// Security rules tests. Dependency-free on purpose: they talk to the Firestore
// emulator over REST. Run with `npm run test:rules` from the repo root.
import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";

const PROJECT = process.env.GCLOUD_PROJECT || "demo-agile-team-poker";
const HOST = process.env.FIRESTORE_EMULATOR_HOST || "127.0.0.1:8080";
const DB = `projects/${PROJECT}/databases/(default)`;
const BASE = `http://${HOST}/v1/${DB}/documents`;

const ROOM = "A".repeat(20);
const ROUND = "round1";
const NOW = "REQUEST_TIME";
const LONG_AGO = new Date("2020-01-01T00:00:00Z");

const b64 = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
const googleUser = (uid, provider = "google.com") => {
  const iat = Math.floor(Date.now() / 1000);
  const claims = {
    sub: uid,
    user_id: uid,
    iat,
    exp: iat + 3600,
    aud: PROJECT,
    iss: `https://securetoken.google.com/${PROJECT}`,
    firebase: { sign_in_provider: provider, identities: {} },
  };
  return `${b64({ alg: "none", typ: "JWT" })}.${b64(claims)}.`;
};

const ADMIN = "owner"; // the emulator's rules-bypassing token
const owner = googleUser("olivia");
const player = googleUser("pedro");
const other = googleUser("oscar");
const stranger = googleUser("sam");

const encode = (value) => {
  if (value === null) return { nullValue: null };
  if (value instanceof Date) return { timestampValue: value.toISOString() };
  if (typeof value === "number") {
    return Number.isInteger(value)
      ? { integerValue: String(value) }
      : { doubleValue: value };
  }
  if (typeof value === "boolean") return { booleanValue: value };
  return { stringValue: value };
};

/** A write; fields equal to NOW become server timestamps. `mask` makes it a partial update. */
const write = (path, data, { mask = false } = {}) => {
  const plain = Object.entries(data).filter(([, v]) => v !== NOW);
  const times = Object.entries(data).filter(([, v]) => v === NOW);
  return {
    update: {
      name: `${DB}/documents/${path}`,
      fields: Object.fromEntries(plain.map(([k, v]) => [k, encode(v)])),
    },
    ...(mask && { updateMask: { fieldPaths: plain.map(([k]) => k) } }),
    updateTransforms: times.map(([fieldPath]) => ({
      fieldPath,
      setToServerValue: "REQUEST_TIME",
    })),
  };
};
const patch = (path, data) => write(path, data, { mask: true });
const remove = (path) => ({ delete: `${DB}/documents/${path}` });

const send = async (token, url, body) => {
  const response = await fetch(url, {
    method: body ? "POST" : "GET",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: body && JSON.stringify(body),
  });
  return { status: response.status, text: await response.text() };
};
const commit = (token, ...writes) => send(token, `${BASE}:commit`, { writes });
const read = (token, path) => send(token, `${BASE}/${path}`);

const allowed = async (request) => {
  const { status, text } = await request;
  assert.equal(status, 200, text);
};
const denied = async (request) => {
  const { status, text } = await request;
  assert.equal(status, 403, `expected a denial, got ${status}: ${text}`);
};

const room = `rooms/${ROOM}`;
const round = `${room}/rounds/${ROUND}`;

const roomData = (uid) => ({ ownerUid: uid, createdAt: NOW, openRoundId: null, roundCount: 0 });
const playerData = (over = {}) => ({ name: "Ana", avatar: "avatar1", joinedAt: NOW, updatedAt: NOW, ...over });
const roundData = (over = {}) => ({ subjectId: 3, status: "open", startedAt: NOW, closedAt: null, ...over });

const createRoom = (token, uid, roomId, over = {}) =>
  commit(
    token,
    write(`rooms/${roomId}`, { ...roomData(uid), ...over }),
    write(`limits/${uid}`, { lastRoomAt: NOW, lastRoomId: roomId }),
    write(`rooms/${roomId}/players/${uid}`, playerData())
  );
const startRound = (token, { id = ROUND, count = 1, over = {} } = {}) =>
  commit(
    token,
    write(`${room}/rounds/${id}`, roundData(over)),
    patch(room, { openRoundId: id, roundCount: count })
  );
const closeRound = (token, id = ROUND) =>
  commit(
    token,
    patch(`${room}/rounds/${id}`, { status: "closed", closedAt: NOW }),
    patch(room, { openRoundId: null })
  );
const vote = (token, uid, over = {}) =>
  commit(
    token,
    write(`${round}/votes/${uid}`, { mood: "happy", future: "up", votedAt: NOW, ...over }),
    write(`${round}/voted/${uid}`, { votedAt: NOW })
  );

// Olivia owns the room; Pedro and Oscar are players; Sam never joins.
beforeEach(async () => {
  await fetch(`http://${HOST}/emulator/v1/${DB}/documents`, { method: "DELETE" });
  const old = { joinedAt: LONG_AGO, updatedAt: LONG_AGO };
  await allowed(
    commit(
      ADMIN,
      write(room, roomData("olivia")),
      ...["olivia", "pedro", "oscar"].map((uid) =>
        write(`${room}/players/${uid}`, playerData(old))
      )
    )
  );
});

test("a full game works", async () => {
  const id = "B".repeat(20);
  await allowed(createRoom(stranger, "sam", id));
  await allowed(startRound(owner));
  await allowed(vote(player, "pedro"));
  await allowed(closeRound(owner));
  await allowed(read(other, `${round}/votes`));
  await allowed(startRound(owner, { id: "round2", count: 2 }));
});

test("signed-out and non-Google users are refused", async () => {
  await denied(read(null, room));
  await denied(createRoom(null, "sam", "B".repeat(20)));
  await denied(createRoom(googleUser("sam", "anonymous"), "sam", "B".repeat(20)));
  await denied(read(googleUser("pedro", "password"), room));
});

test("rooms cannot be listed or read without joining", async () => {
  await denied(read(owner, "rooms"));
  await denied(read(stranger, room));
  await denied(read(stranger, `${room}/players`));
  await denied(read(stranger, `${room}/rounds`));
  await allowed(read(player, room));
  await allowed(read(player, `${room}/players`));
});

test("room creation is validated and rate limited", async () => {
  const id = "B".repeat(20);
  await denied(createRoom(stranger, "sam", id, { ownerUid: "olivia" }));
  await denied(createRoom(stranger, "sam", id, { extra: "x" }));
  await denied(createRoom(stranger, "sam", id, { roundCount: -100 }));
  await denied(createRoom(stranger, "sam", "short"));
  await denied(commit(stranger, write(`rooms/${id}`, roomData("sam"))));

  await allowed(createRoom(stranger, "sam", id));
  await denied(createRoom(stranger, "sam", "C".repeat(20)));
  await allowed(commit(ADMIN, write("limits/sam", { lastRoomAt: LONG_AGO, lastRoomId: id })));
  await allowed(createRoom(stranger, "sam", "C".repeat(20)));
});

test("one batch cannot create two rooms", async () => {
  const [a, b] = ["B".repeat(20), "C".repeat(20)];
  await denied(
    commit(
      stranger,
      write(`rooms/${a}`, roomData("sam")),
      write(`rooms/${b}`, roomData("sam")),
      write("limits/sam", { lastRoomAt: NOW, lastRoomId: a })
    )
  );
});

test("players can only join as themselves, with valid data", async () => {
  await denied(commit(stranger, write(`${room}/players/zoe`, playerData())));
  await denied(commit(stranger, write(`${room}/players/sam`, playerData({ name: "  " }))));
  await denied(commit(stranger, write(`${room}/players/sam`, playerData({ name: "x".repeat(41) }))));
  await denied(commit(stranger, write(`${room}/players/sam`, playerData({ avatar: "javascript:1" }))));
  await denied(commit(stranger, write(`${room}/players/sam`, playerData({ isOwner: "yes" }))));
  await denied(commit(stranger, write(`rooms/${"Z".repeat(20)}/players/sam`, playerData())));
  await allowed(commit(stranger, write(`${room}/players/sam`, playerData())));
});

test("players can rename themselves but nobody else", async () => {
  const rename = { name: "New", avatar: "avatar2", updatedAt: NOW };
  await denied(commit(owner, patch(`${room}/players/pedro`, rename)));
  await allowed(commit(player, patch(`${room}/players/pedro`, rename)));
});

test("only the owner controls rounds", async () => {
  await denied(startRound(player));
  await denied(startRound(stranger));
  await allowed(startRound(owner));
  await denied(closeRound(player));
  await allowed(closeRound(owner));
});

test("room ownership cannot be taken or given away", async () => {
  await denied(commit(player, patch(room, { ownerUid: "pedro" })));
  await denied(commit(owner, patch(room, { ownerUid: "pedro" })));
});

test("only one round can be open", async () => {
  await allowed(startRound(owner));
  await denied(startRound(owner, { id: "round2", count: 2 }));
  // Neither half of the start/close pairs is accepted alone.
  await denied(commit(owner, write(`${room}/rounds/round2`, roundData())));
  await denied(commit(owner, patch(room, { openRoundId: null })));
  await denied(commit(owner, patch(round, { status: "closed", closedAt: NOW })));
});

test("rounds are validated, capped and final once closed", async () => {
  await denied(startRound(owner, { over: { subjectId: 21 } }));
  await denied(startRound(owner, { over: { subjectId: 1.5 } }));
  await denied(startRound(owner, { count: 0 }));
  await allowed(startRound(owner));
  await allowed(closeRound(owner));
  await denied(commit(owner, patch(round, { status: "open" }), patch(room, { openRoundId: ROUND, roundCount: 2 })));
  await allowed(commit(ADMIN, patch(room, { roundCount: 200 })));
  await denied(startRound(owner, { id: "round2", count: 201 }));
});

test("votes stay secret until the round closes, even from the owner", async () => {
  await allowed(startRound(owner));
  await allowed(vote(player, "pedro"));

  await allowed(read(player, `${round}/votes/pedro`));
  for (const token of [owner, other, stranger]) {
    await denied(read(token, `${round}/votes/pedro`));
    await denied(read(token, `${round}/votes`));
  }
  await allowed(read(other, `${round}/voted`));

  await allowed(closeRound(owner));
  await allowed(read(other, `${round}/votes`));
  await denied(read(stranger, `${round}/votes`));
});

test("nobody can vote for someone else or without joining", async () => {
  await allowed(startRound(owner));
  await denied(vote(owner, "pedro"));
  await denied(vote(stranger, "sam"));
});

test("votes are validated and tied to their public marker", async () => {
  await allowed(startRound(owner));
  await denied(vote(player, "pedro", { mood: "angry" }));
  await denied(vote(player, "pedro", { future: "sideways" }));
  await denied(vote(player, "pedro", { note: "x" }));
  await denied(commit(player, write(`${round}/voted/pedro`, { votedAt: NOW })));
  await denied(commit(player, write(`${round}/votes/pedro`, { mood: "sad", future: "up", votedAt: NOW })));
  await denied(
    commit(
      player,
      write(`${round}/votes/pedro`, { mood: "sad", future: "up", votedAt: NOW }),
      write(`${round}/voted/pedro`, { votedAt: NOW, mood: "sad" })
    )
  );
});

test("a vote can be changed while open, but not spammed or changed after", async () => {
  await allowed(startRound(owner));
  await allowed(vote(player, "pedro"));
  await denied(vote(player, "pedro", { mood: "sad" }));
  await new Promise((resolve) => setTimeout(resolve, 1200));
  await allowed(vote(player, "pedro", { mood: "sad" }));
  await allowed(closeRound(owner));
  await denied(vote(other, "oscar"));
});

test("nothing can be deleted", async () => {
  await allowed(startRound(owner));
  await allowed(vote(player, "pedro"));
  await denied(commit(owner, remove(room)));
  await denied(commit(owner, remove(`${room}/players/pedro`)));
  await denied(commit(owner, remove(round)));
  await denied(commit(player, remove(`${round}/votes/pedro`)));
  await denied(commit(player, remove("limits/pedro")));
});

test("a room may have a short name", async () => {
  await denied(createRoom(stranger, "sam", "B".repeat(20), { name: " " }));
  await denied(createRoom(stranger, "sam", "B".repeat(20), { name: "x".repeat(41) }));
  await allowed(createRoom(stranger, "sam", "B".repeat(20), { name: "Sprint 12" }));
});

test("a saved profile is private and validated", async () => {
  const profile = (over = {}) => ({ name: "Ana", avatar: "avatar1", updatedAt: NOW, ...over });
  await denied(commit(other, write("users/pedro", profile())));
  await denied(commit(player, write("users/pedro", profile({ name: " " }))));
  await denied(commit(player, write("users/pedro", profile({ avatar: "avatar9" }))));
  await denied(commit(player, write("users/pedro", profile({ email: "a@b.c" }))));
  await allowed(commit(player, write("users/pedro", profile())));
  await allowed(read(player, "users/pedro"));
  await denied(read(owner, "users/pedro"));
  await denied(read(owner, "users"));
});

test("only rooms you joined can be saved, and only you see or remove them", async () => {
  const entry = (over = {}) => ({ name: "Sprint 12", organizer: false, playedAt: NOW, ...over });
  const mine = `users/pedro/history/${ROOM}`;
  await denied(commit(player, write(`users/pedro/history/${"Z".repeat(20)}`, entry())));
  await denied(commit(stranger, write(`users/sam/history/${ROOM}`, entry())));
  await denied(commit(other, write(mine, entry())));
  await denied(commit(player, write(mine, entry({ name: "x".repeat(41) }))));
  await denied(commit(player, write(mine, entry({ organizer: "yes" }))));
  await allowed(commit(player, write(mine, entry())));
  await allowed(read(player, "users/pedro/history"));
  await denied(read(owner, "users/pedro/history"));
  await denied(commit(owner, remove(mine)));
  await allowed(commit(player, remove(mine)));
});
