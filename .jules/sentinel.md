## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2026-06-04 - [Fix Missing Authentication on Server Actions]
**Vulnerability:** Server Actions in `src/ai/flows/` (`analyzeFoodIntake` and `suggestCustomMealPlans`) were publicly accessible without any authentication checks.
**Learning:** Next.js Server Actions are public endpoints by default. Even if not currently called from the frontend UI (like `suggestCustomMealPlans`), they must explicitly validate authentication to prevent unauthorized execution.
**Prevention:** Always require and validate an authentication token (like a Firebase ID token) in the Server Action before processing the request. Because `firebase-admin` is excluded in this project, use the Google Identity Toolkit REST API for validation.
