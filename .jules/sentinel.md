## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-27 - [Missing Authentication on Publicly Accessible Server Actions]
**Vulnerability:** Next.js Server Actions `suggestCustomMealPlans` and `analyzeFoodIntake` were publicly accessible without any authentication checks, meaning anyone could trigger AI flows and generate custom meal plans or analyze food without logging in.
**Learning:** Next.js Server Actions are public API endpoints by default. Even though they may only be used internally by the React frontend, they must explicitly secure themselves. Since this project deliberately omits `firebase-admin`, we must manually extract `idToken` from the frontend (via `auth.currentUser?.getIdToken()`) and verify it in the Server Action using the Google Identity Toolkit REST API (`https://identitytoolkit.googleapis.com/v1/accounts:lookup`).
**Prevention:** Always treat Server Actions as public endpoints. Require an `idToken` argument (passed outside of Genkit payload schema to prevent token leakage in AI observability) and verify the token using `verifyToken` before processing the request.
