# PrepTrack

Daily study schedule tracker with a Google sign-in screen and history stored in Firebase.

## Deploy on Netlify

Connect this repository in Netlify (a drag-and-drop deploy will not work, because the build step is what reads the environment variables). Set these under Site configuration → Environment variables, then deploy:

| Variable | Required |
|---|---|
| `FIREBASE_API_KEY` | yes |
| `FIREBASE_AUTH_DOMAIN` | yes |
| `FIREBASE_PROJECT_ID` | yes |
| `FIREBASE_APP_ID` | yes |
| `FIREBASE_STORAGE_BUCKET` | no |
| `FIREBASE_MESSAGING_SENDER_ID` | no |
| `ALLOWED_EMAILS` | no — comma-separated Google accounts allowed in |

In Firebase: enable Authentication → Google, create a Firestore database, and add the Netlify domain under Authentication → Settings → Authorised domains.

Firestore rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/days/{day} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```
