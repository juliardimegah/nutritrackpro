## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-18 - [Prevent Information Exposure in Auth Error Toasts]
**Vulnerability:** Raw error messages from Firebase Auth (`error.message`) were directly rendered to users via a toast on the registration page.
**Learning:** Returning `error.message` from generic catch blocks exposes backend implementation details and potentially sensitive stack or state information to the end user, which constitutes CWE-200. The codebase uses a localization system that can safely map specific error codes to user-friendly messages.
**Prevention:** Catch blocks should never pass raw `error.message` strings directly to user-facing UI components like toasts. Instead, inspect `error.code` or `error.message` to identify the specific error, and map it to a predefined, secure, and localized string for display. The raw error should still be logged via `console.error` for observability.
