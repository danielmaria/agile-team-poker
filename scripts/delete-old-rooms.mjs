// Permanently deletes rooms that haven't started or closed a round for a while,
// with everything inside them. Dependency-free; run by the "Delete old rooms"
// workflow. Usage: node scripts/delete-old-rooms.mjs [--dry-run]
//
// PROJECT_ID       Firebase project
// ACCESS_TOKEN     Google access token that may read and delete Firestore data
// RETENTION_DAYS   optional, 90 by default
import { pathToFileURL } from "node:url";

const DAY = 24 * 60 * 60 * 1000;
const MAX_PER_RUN = 500; // stays within the free daily quota; the rest waits
const MAX_WRITES = 500; // Firestore's limit per commit

/**
 * Deletes rooms (and expired room creation limits) last changed before `cutoff`.
 * Interrupted runs are safe: a room goes last, so the next run finds it again.
 */
export const deleteOldRooms = async ({
  project,
  token,
  cutoff,
  dryRun = false,
  host = "https://firestore.googleapis.com",
}) => {
  const root = `projects/${project}/databases/(default)/documents`;

  const call = async (path, body) => {
    const response = await fetch(`${host}/v1/${path}`, {
      method: body ? "POST" : "GET",
      headers: { Authorization: `Bearer ${token}` },
      body: body && JSON.stringify(body),
    });
    if (!response.ok) {
      throw new Error(`Firestore ${response.status}: ${await response.text()}`);
    }
    return response.json();
  };

  const findOlder = async (collectionId, field) => {
    const results = await call(`${root}:runQuery`, {
      structuredQuery: {
        from: [{ collectionId }],
        where: {
          fieldFilter: {
            field: { fieldPath: field },
            op: "LESS_THAN",
            value: { timestampValue: cutoff.toISOString() },
          },
        },
        orderBy: [{ field: { fieldPath: field } }],
        limit: MAX_PER_RUN,
      },
    });
    return results.flatMap(({ document }) => document ?? []);
  };

  const list = async (path) => {
    const names = [];
    let pageToken = "";
    do {
      const query = new URLSearchParams({
        pageSize: "300",
        "mask.fieldPaths": "__name__",
        ...(pageToken && { pageToken }),
      });
      const page = await call(`${path}?${query}`);
      names.push(...(page.documents ?? []).map(({ name }) => name));
      pageToken = page.nextPageToken;
    } while (pageToken);
    return names;
  };

  const remove = async (names) => {
    for (let i = 0; i < names.length; i += MAX_WRITES) {
      const writes = names.slice(i, i + MAX_WRITES).map((name) => ({ delete: name }));
      await call(`${root}:commit`, { writes });
    }
  };

  // Every round started or closed updates the room, so this is its last activity.
  const rooms = (await findOlder("rooms", "createdAt")).filter(
    ({ updateTime }) => new Date(updateTime) < cutoff
  );
  const limits = await findOlder("limits", "lastRoomAt");

  if (!dryRun) {
    for (const { name } of rooms) {
      for (const round of await list(`${name}/rounds`)) {
        await remove([
          ...(await list(`${round}/votes`)),
          ...(await list(`${round}/voted`)),
          round,
        ]);
      }
      await remove(await list(`${name}/players`));
      await remove([name]);
    }
    await remove(limits.map(({ name }) => name));
  }

  return { rooms: rooms.length, limits: limits.length };
};

const main = async () => {
  const { PROJECT_ID, ACCESS_TOKEN, RETENTION_DAYS = "90" } = process.env;
  const days = Number(RETENTION_DAYS);
  if (!PROJECT_ID || !ACCESS_TOKEN) {
    throw new Error("PROJECT_ID and ACCESS_TOKEN are required.");
  }
  if (!Number.isInteger(days) || days < 1) {
    throw new Error("RETENTION_DAYS must be a whole number of days, at least 1.");
  }
  const dryRun = process.argv.includes("--dry-run");
  const { rooms, limits } = await deleteOldRooms({
    project: PROJECT_ID,
    token: ACCESS_TOKEN,
    cutoff: new Date(Date.now() - days * DAY),
    dryRun,
  });
  console.log(
    `${dryRun ? "Would delete" : "Deleted"} ${rooms} rooms and ${limits} creation limits inactive for ${days} days.`
  );
};

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  await main();
}
