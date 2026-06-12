## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-18 - [Secure Server Actions via Rest API Token Validation]
**Vulnerability:** Next.js Server Actions running AI flows (`analyzeFoodIntake`, `suggestCustomMealPlans`) were publicly accessible without authentication.
**Learning:** In a Next.js environment without the `firebase-admin` SDK, standard server-side token validation isn't available. Instead, the ID Token must be passed from the client and verified against the Google Identity Toolkit REST API (`accounts:lookup`). Additionally, `import.meta.env` should not be used in Next.js Server environments; always use `process.env`.
**Prevention:** Implement an API-based token validation utility and require the client to pass the ID Token for every sensitive Server Action. Always use `process.env` in Next.js.
