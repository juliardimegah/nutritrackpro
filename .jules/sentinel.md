## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2024-05-24 - [CRITICAL] Prevent unauthorized execution of Server Actions
**Vulnerability:** Next.js Server Actions were accessible publicly without any authentication validation. This allowed unauthorized users to invoke `analyzeFoodIntake` and `suggestCustomMealPlans` which perform costly AI operations.
**Learning:** In Next.js, 'use server' actions are essentially public endpoints. They must explicitly validate the user's session or token to ensure authorization, even if not explicitly called in UI. Since `firebase-admin` is not used in this project, Firebase ID tokens must be explicitly fetched on the frontend and verified server-side using the Google Identity Toolkit REST API. The token should be passed as a separate function argument outside the Genkit input schema to avoid leaking tokens in Genkit observability logs.
**Prevention:** Always authenticate 'use server' functions. Retrieve `idToken` on frontend via `auth.currentUser?.getIdToken()` and verify it in the action using `verifyIdToken(idToken)` before processing the logic.
