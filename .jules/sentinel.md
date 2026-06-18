## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-18 - [Fix Unauthenticated Server Actions]
**Vulnerability:** Next.js Server Actions `analyzeFoodIntake` and `suggestCustomMealPlans` lacked authentication, allowing unauthenticated public access. This is problematic because Server Actions are publicly exposed HTTP endpoints.
**Learning:** Genkit observability logging can leak tokens if passed inside the payload schema (zod).
**Prevention:** Always secure Server Actions by verifying a Firebase ID token. Pass the `idToken` as a separate argument outside of the input schema to avoid logging secrets via Genkit, and verify it server-side using the Google Identity Toolkit REST API.
