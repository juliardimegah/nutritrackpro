## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.
## 2025-05-18 - [Fix Unauthenticated Server Actions]
**Vulnerability:** Server Actions in Next.js (`'use server'`) are publicly accessible endpoints. `analyzeFoodIntake` and `suggestCustomMealPlans` lacked authentication, allowing unauthenticated public execution.
**Learning:** Genkit payloads can be observed, so security tokens must be passed outside the Genkit input schema and explicitly verified server-side.
**Prevention:** Always require and verify an ID token for Server Actions handling sensitive data or AI features. Use `verifyIdToken` which calls the `accounts:lookup` API.
