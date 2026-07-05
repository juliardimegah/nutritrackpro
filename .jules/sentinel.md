## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-18 - [Fix Unauthenticated Server Actions]
**Vulnerability:** Next.js Server Actions (e.g., \`analyzeFoodIntake\` and \`suggestCustomMealPlans\`) were publicly accessible without authentication.
**Learning:** Next.js Server Actions are exposed as public endpoints by default. Even if only intended to be called by authenticated users on the frontend, they must explicitly validate authentication server-side to prevent unauthorized execution.
**Prevention:** Always require and validate an authentication token (e.g., Firebase ID Token via Google Identity Toolkit REST API when \`firebase-admin\` is unavailable) as an argument in Server Actions before executing sensitive logic.
