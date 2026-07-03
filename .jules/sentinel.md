## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-19 - [Secure Server Actions]
**Vulnerability:** Next.js Server Actions were accessible to unauthenticated users.
**Learning:** Next.js Server Actions are publicly accessible endpoints by default. Even if they are not explicitly called from the frontend, they must be secured. In this Firebase-backed architecture (without firebase-admin), ID tokens must be explicitly fetched on the frontend and validated using the Google Identity Toolkit REST API within the Server Action to ensure the caller is authenticated.
**Prevention:** Always require and validate an `idToken` argument in Server Actions (`use server` functions) to prevent unauthorized execution and potential data/functionality exposure.
