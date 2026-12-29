# Agile Team Poker

A free, real-time game that helps agile teams find out how they are really doing, based on [Agile Team Poker](https://dionatanmoura.com/2022/02/16/agile-team-poker-dbc-um-assessment-para-times-ageis/).

The organizer opens a room and shares the link. For each of 20 statements about the team, everyone secretly plays two cards: how they feel about it today, and where they think it is heading. When the round closes, all cards are revealed and the team discusses them. A report sums up the session. Your name, avatar and the rooms you joined are saved to your account, so you can return to a room without its code.

The game looks like a card room, and the front page has a practice table that needs no login: you play against three scripted teammates while the app explains what the cards and results mean.

Built with React, TypeScript and Material UI, on Firebase (Google login, Firestore and Hosting).

## Run it locally

You need Node.js 20+, Java 21+ and the [Firebase CLI](https://firebase.google.com/docs/cli). You don't need a Firebase project.

```bash
npm install
```

```bash
npm run emulators
```

In another terminal:

```bash
npm run start:emulators
```

Run the tests with `npm test`, and the security rules tests with `npm run test:rules`.

## Set up Firebase

1. Create a project in the [Firebase console](https://console.firebase.google.com). The free Spark plan is enough.
2. **Authentication > Sign-in method:** enable **Google**, and only Google.
3. **Firestore Database:** create a database in production mode. Its location can't be changed later.
4. **Project settings > Your apps:** add a web app. Copy `.env.example` to `.env` and fill in the values shown. They identify the project and aren't secret; the Firestore rules are what protect the data.
5. Build and deploy, using your project ID:

```bash
npm run build
```

```bash
firebase deploy --only firestore:rules,hosting --project YOUR_PROJECT_ID
```

6. **App Check:** register the web app with reCAPTCHA Enterprise, put the site key in `REACT_APP_RECAPTCHA_SITE_KEY`, and deploy again. Once the App Check metrics show your own traffic as verified, enforce it for Firestore and Authentication. This blocks scripts that don't come from the app.
7. If you use your own domain, add it in **Authentication > Settings > Authorized domains**.

## Automatic deploys

Pushing a tag deploys the app and the Firestore rules to production, once the tests pass. In GitHub, add these to the `production` environment:

- **Secrets:** `FIREBASE_API_KEY`, `FIREBASE_AUTH_DOMAIN`, `FIREBASE_PROJECT_ID`, `FIREBASE_STORAGE_BUCKET`, `FIREBASE_MESSAGING_SENDER_ID`, `FIREBASE_APP_ID`, and `FIREBASE_SERVICE_ACCOUNT` (the JSON key of a service account with the Firebase Hosting Admin and Firebase Rules Admin roles).
- **Variable:** `RECAPTCHA_SITE_KEY`.

## Deleting old rooms

Rooms stay in the database until you delete them. The **Delete old rooms** workflow permanently deletes rooms where no round was started or closed for 90 days.

1. Give the service account the **Cloud Datastore User** role as well.
2. In GitHub, run the workflow by hand from the **Actions** tab. By default it only counts the rooms it would delete.
3. To run it every Monday, add a **repository** variable (not an environment one) named `DELETE_OLD_ROOMS` with the value `true`. GitHub pauses scheduled workflows in public repositories after 60 days without activity; if that happens, enable it again in the **Actions** tab.

## License

MIT. See [LICENSE](LICENSE).
