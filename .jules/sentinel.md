## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-19 - [Authentication Architecture in Server Actions]
**Vulnerability:** Next.js Server Actions were accessible to unauthenticated users, posing an abuse vector for backend functionality (Genkit AI flows).
**Learning:** In projects explicitly excluding `firebase-admin`, backend validation of user sessions must rely on the Firebase ID token (passed explicitly outside of typical Genkit payload schemas to prevent logging leakage) and validation against the Google Identity Toolkit REST API (`accounts:lookup`). Furthermore, Server Actions with breaking signature changes (like requiring an `idToken`) must be thoroughly checked against all potential frontend call sites, even if uncalled or unreachable from the current UI.
**Prevention:** Ensure explicit validation via Google Identity Toolkit REST API instead of standard `firebase-admin` approaches. Whenever adding required parameters to a Server Action, diligently grep/search the entire codebase to update or acknowledge all occurrences to avoid compilation failures and regressions.
