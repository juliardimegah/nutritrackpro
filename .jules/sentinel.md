## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2024-06-20 - Unauthenticated Server Actions
**Vulnerability:** AI Server Actions (`analyzeFoodIntake`, `suggestCustomMealPlans`) were publicly accessible without requiring user authentication.
**Learning:** Next.js Server Actions are public endpoints by default. Even when used with Next.js, and without `firebase-admin`, Firebase ID tokens must be explicitly fetched on the frontend (via `await auth.currentUser?.getIdToken()`), passed as separate arguments to Server Actions (outside the data payload schema to prevent token leakage via Genkit observability logging), and verified server-side using the Google Identity Toolkit REST API (`accounts:lookup`).
**Prevention:** Always require and verify an `idToken` argument in Server Actions handling sensitive data or relying on user context, particularly in architectures utilizing Firebase without `firebase-admin`.
