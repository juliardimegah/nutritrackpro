## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-23 - [Fix Auth Bypass in Server Actions]
**Vulnerability:** Next.js Server Actions were accessible publicly without authentication.
**Learning:** Next.js Server Actions are public endpoints by default. Any AI flows or backend logic exposed as a server action must explicitly perform authentication and authorization checks. Because `firebase-admin` is not used, `idToken` must be passed from the frontend and verified using the Google Identity Toolkit REST API. It is important to pass `idToken` as a separate argument and not within the Zod payload schema to avoid token leakage via Genkit observability logging.
**Prevention:** Always require and verify an `idToken` inside `'use server'` functions before performing sensitive operations or invoking AI flows.
