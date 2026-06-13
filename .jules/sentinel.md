## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-18 - [Secure Next.js Server Actions with ID Token Validation]
**Vulnerability:** Next.js Server Actions are publicly accessible endpoints by default and require manual authorization checks.
**Learning:** In this architecture, Firebase Admin SDK is deliberately omitted to prevent exposing service accounts. Because of this, standard backend token verification with Firebase Admin doesn't work. Instead, Server Actions must be secured by explicitly verifying Firebase ID tokens via the Google Identity Toolkit REST API (`accounts:lookup`), passing the token separately from the data payload schema to prevent token leakage in observability logs.
**Prevention:** Always implement explicit ID token validation using the REST API for all Server Actions that access user data or consume sensitive resources. Pass the `idToken` as an argument alongside the input payload.
