# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A real-time team **health assessment** game, based on [Agile Team Poker](https://dionatanmoura.com/2022/02/16/agile-team-poker-dbc-um-assessment-para-times-ageis/). The READMEs say "estimate tasks", but there are no story points: players vote on how they feel about 20 fixed statements about their team.

## Game rules

These are the intended rules (also explained to users in the in-app guide in `HowToPlay.tsx`). Preserve them when refactoring.

1. An **organizer** creates a room and shares its link (`/?roomHash=<roomId>`). Everyone signs in with Google, then picks a display name and one of 8 avatars. The organizer also votes.
2. The organizer opens a round for one of the 20 **subjects**, in any order. Only one round can be open at a time.
3. Each vote is exactly two cards, sent together:
   - **mood**, how the topic is today: `happy` | `neutral` | `sad`
   - **future**, where it is heading: `up` | `neutral` | `down`
4. While the round is open, everyone can see *who* has voted, but only their own cards. Votes are accepted only while the round is open, and a player may vote again; the last vote counts.
5. When the organizer closes the round, all cards are revealed and the team discusses the highs and lows.
6. The organizer can restart a closed subject any number of times. Per player and subject, only the latest vote counts, so someone who skips the restarted round keeps their earlier vote in the report.
7. The game can end before all 20 subjects are played. Anyone in the room can open the report once a round has been closed; it only includes closed rounds.

**Report:** for each subject, the most common mood sets the arrow's color (green/yellow/red) and the most common future sets its rotation (up/flat/down). Ties resolve to the worse mood (`sad`, then `neutral`), and to `neutral` for future. A subject gets a ⚠️ when its future is `down`, or `neutral` while its mood isn't `happy`.

## Commands

```bash
# emulators and rules tests (need firebase-tools and Java)
npm run emulators                            # Auth + Firestore emulators
npm run test:rules                           # security rules and room deletion tests; starts its own emulator

# the app (Create React App, TypeScript, MUI 6)
npm run start:emulators                      # dev server against the emulators; no Firebase project needed
npm start                                    # dev server against the real project in .env
npm run build                                # also runs ESLint; CI fails on warnings
npx tsc --noEmit                             # type check
CI=true npm test                             # all tests, no watch mode
CI=true npm test -- src/game/game.test.ts    # one file
CI=true npm test -- -t "test name"           # one test by name
```

- To run one rules test, start the emulators, then `node --test --test-name-pattern "secret" firestore-tests/rules.test.mjs`. This wipes the emulator's Firestore data.
- If the emulator can't be downloaded, set `FIRESTORE_EMULATOR_BINARY_PATH` to a cached jar in `~/.cache/firebase/emulators/`.
- `.firebaserc` points to the offline project `demo-agile-team-poker` on purpose. Real deploys pass `--project` explicitly.
- Configuration is listed in `.env.example`; creating the Firebase project is covered in `README.md`.

## Architecture

The browser talks directly to Firebase, so **`firestore.rules` is the server**: every permission, validation and limit lives there, and its header documents the data model. Any change to what is stored needs a matching change in the rules, in `RoomService.ts` and in `firestore-tests/`.

```
rooms/{roomId}                 ownerUid, openRoundId, roundCount, name (optional)
  players/{uid}                name, avatar
  rounds/{roundId}             subjectId, status
    votes/{uid}                the cards; readable by others only when the round is closed
    voted/{uid}                "has voted" marker without the cards
limits/{uid}                   room creation cooldown
users/{uid}                    saved name and avatar (private)
  history/{roomId}             rooms the player joined, for the home page (private)
```

Design decisions that span several files:

- **Some writes only work as one batch**, because the rules check each half against the other: room + `limits` + player, round + `openRoundId`, vote + `voted` marker. `openRoundId` is what guarantees a single open round.
- **Closing a round is final.** Restarting a subject creates a new round, and `buildReport` merges the rounds.
- **The organizer is whoever's uid is `ownerUid`.** There are no room passwords; the unguessable room id is the invitation, so rooms can't be listed.
- **`onRounds` ignores unconfirmed local writes.** Otherwise the organizer's browser would request the votes before the server considers the round closed, and be refused.
- `useRoom` combines all listeners into the state `Dashboard` hands to its children. `App.tsx` chooses between `SignIn`, `Tutorial`, `Lobby` and `Dashboard`; there is no router. Only `roomId` and the chosen `language` are kept in `localStorage`.
- **The look is a card room.** `RoomLayout` (top bar, scrolling table, bottom dock), `PokerTable` (players seated around the topic card) and `PlayingCard` draw it; colors and the MUI theme are in `src/theme.ts`.
- **The practice game** (`src/tutorial/`, from "Try it without logging in" on the sign-in page) runs in the browser with three scripted teammates from `src/game/practice.ts`. It reuses the room's components, so those take callbacks (`onPlay`, `onStart`, `onReveal`, `loadRounds`) instead of importing `RoomService`; only `Dashboard` and `Lobby` write to Firestore.
- **There is one menu**, `PlayerMenu`: a burger button near the top right of every screen. There is no top bar. The language is switched there.
- **All texts live in `src/i18n/`** (English, Brazilian Portuguese, Spanish, Dutch, German), read with `useI18n()`; no dependency. `en.ts` defines the shape and the type check fails when another language lacks a key, so add every new text to all five. Keep errors in state as keys (`ErrorKey`), not sentences, so they follow a language change. Without a `LanguageProvider` the texts are English, which tests rely on. `firestore.rules` and user-entered names are not translated.
- `ProfileService` holds each player's private data. `Dashboard` records a room in `history` whenever it is opened; an entry whose room was deleted stays until the player removes it.
- `src/game/` is pure logic without React or Firebase, and is where unit tests belong.
- **Actions live in the dock of `RoomLayout`** (at the bottom on phones, at the side from `md` up), within thumb reach: `RoundsControl` (organizer) and `VotePanel` (everyone, only while a round is open). Longer content opens in a `BottomSheet`, and dialogs are full screen on phones.
- `useCards()` in `helpers/cardHelper.ts` joins card icons with their texts, for the voting sheet, player list, report and tutorial. Descriptions are always visible, so keep them short enough for three cards side by side at 320px, in every language.
- Subject texts are in `src/i18n/` under `subjects`; their ids come from `src/game/subjects.ts` and pictures from `SubjectInfoButton.tsx`. IDs 1-20 must match, and the rules enforce that range.

**Tests:** screens are tested with `RoomService` and `AuthService` mocked, so they never load Firebase. CRA resets mocks before each test, so set return values in `beforeEach`. What Firestore accepts or refuses is tested only in `firestore-tests/`.

**Old rooms:** clients can't delete anything except entries in their own room history. `scripts/delete-old-rooms.mjs` permanently deletes rooms with no round started or closed for 90 days. Its weekly workflow does nothing until the repository variable `DELETE_OLD_ROOMS` is `true`. If you add a subcollection, delete it there too.

**Deployment** (`.github/workflows`): pushes to `main` and pull requests only run CI. Pushing any tag deploys Hosting and the Firestore rules together to production.

## Project goals

Set by the owner; favor them when making design choices:

1. **Mobile first.** Design for phones (from 320px) and enhance for desktop. Never put information only in a hover tooltip, and keep main touch targets at least 44px high.
2. **Firebase only.** Stay within what the free Spark plan offers (no Cloud Functions).
3. **Open to anyone with a Google login, and free to use,** so treat every client as hostile: enforce identity, roles and vote secrecy in the Firestore rules, never only in the UI.
