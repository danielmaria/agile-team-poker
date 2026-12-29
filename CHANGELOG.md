# Changelog

## 1.0.0 - 2026-12-29

A new version of the game, rebuilt as a card room.

### New
- A card-table look, designed for phones first.
- A practice game with scripted teammates that needs no login.
- One menu behind your avatar on every screen.
- Your name, avatar and the rooms you joined are saved to your account.
- Rooms can have a name.
- A "How to play" guide inside the app.
- English, Portuguese, Spanish, German and Dutch.
- The game's own card suits, logo and new pictures for some topics.

### Changed
- Topic pictures are much smaller and load before you open them.
- No server of its own: the app talks to Firebase directly, and the Firestore rules enforce who can do what and keep votes secret.
- Hosted on Firebase Hosting.

### Removed
- The "Buy me a coffee" menu item.

### Upgrading
- Rooms created with earlier versions don't open in this one.
