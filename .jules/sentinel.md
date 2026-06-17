## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-19 - [Authentication Architecture in Server Actions]
**Vulnerability:** Next.js Server Actions (`'use server'`) used for AI flows were publicly accessible without verifying authentication, leading to potentially unauthorized requests and data leakage.
**Learning:** Because `firebase-admin` is excluded from the project constraints, we must explicitly fetch Firebase ID tokens on the frontend via `await auth.currentUser?.getIdToken()`, pass them as a separate argument to the Server Action (outside of the main data payload schema, otherwise it gets tracked by Genkit observability logger), and verify them server-side using the Google Identity Toolkit REST API (`accounts:lookup`).
**Prevention:** Always ensure any Server Action interacting with sensitive data or authenticated states explicitly takes an `idToken` parameter and validates it with `verifyIdToken` before proceeding.
