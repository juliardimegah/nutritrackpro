## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2026-06-28 - [Authentication Architecture in Server Actions]
**Vulnerability:** Missing authorization checks on sensitive backend operations (Server Actions in Next.js).
**Learning:** Server Actions exported from `'use server'` files (like Genkit flows) are essentially public endpoints. They must explicitly require and validate an `idToken` even if they aren't currently being called by the frontend, to prevent unauthorized access. The project intentionally avoids `firebase-admin`, so tokens must be validated using the Google Identity Toolkit REST API.
**Prevention:** Always require an `idToken` argument in Server Action signatures, validate it explicitly using a REST call to Firebase, and use codebase searches (e.g. `grep -rnw`) to verify all call sites before modifying function signatures.
