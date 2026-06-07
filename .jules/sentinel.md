## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-18 - [Fix Information Exposure in Registration Errors]
**Vulnerability:** Raw Firebase authentication error messages (`error.message`) were being directly exposed to the UI via toast notifications during user registration.
**Learning:** Exposing raw backend/authentication error messages directly to the client can inadvertently leak internal system details, exact validation requirements, or user enumeration context. This violates the principle of failing securely (CWE-200).
**Prevention:** Always map specific backend error codes (e.g., `error.code === 'auth/email-already-in-use'`) to safe, localized user-facing messages. Log the raw error objects server-side (or securely in browser console logs for observability) but never display `error.message` directly in the UI. Provide a generic fallback message for unmapped errors.
