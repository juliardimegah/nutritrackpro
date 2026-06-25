## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.
## 2026-06-25 - [Server Actions Authentication]
**Vulnerability:** Server Actions in Next.js (`suggestCustomMealPlans` and `analyzeFoodIntake`) were missing authentication checks.
**Learning:** Next.js Server Actions are public endpoints by default. Even without explicit API routes, they must validate authentication tokens (e.g. Firebase ID tokens via REST API) to prevent unauthorized usage and data leaks. Passing the token as a separate argument outside the payload avoids leaking the token into Genkit trace logs.
**Prevention:** Always require and verify an ID token before executing the main logic of any Server Action.
