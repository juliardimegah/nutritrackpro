## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.
## 2025-05-28 - [Add Auth to Exposed Server Actions]
**Vulnerability:** Next.js Server Actions (`analyzeFoodIntake` and `suggestCustomMealPlans`) were exposed as public endpoints without authentication.
**Learning:** Server Actions (`'use server'`) function as public API endpoints by default and must explicitly enforce authentication/authorization.
**Prevention:** Always validate a user's `idToken` in Server Actions using a verification utility (e.g. Google Identity Toolkit REST API `accounts:lookup`) before processing any logic. Pass the `idToken` to the action explicitly from the client.
