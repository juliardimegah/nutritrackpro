## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.
## 2024-06-10 - [Fix Unauthenticated Server Actions]
**Vulnerability:** Next.js Server Actions `analyzeFoodIntake` and `suggestCustomMealPlans` lacked authentication, allowing unauthenticated public access.
**Learning:** Next.js Server Actions are publicly accessible endpoints. Relying on client-side state is insufficient; backend execution must explicitly validate authentication via ID tokens when not using `firebase-admin`.
**Prevention:** Always require and verify `idToken` using `verifyIdToken` in Server Actions to enforce authentication before generating output or executing sensitive logic.
