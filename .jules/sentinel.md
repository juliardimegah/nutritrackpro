## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-07-01 - [Add Authentication to Server Actions]
**Vulnerability:** The Next.js Server Actions `analyzeFoodIntake` and `suggestCustomMealPlans` lacked authentication, allowing unauthenticated public execution.
**Learning:** Next.js Server Actions are publicly accessible endpoints by default. Even if not actively called from the frontend UI or if seemingly protected by frontend routing, their execution must explicitly validate authentication to prevent unauthorized access. In a Firebase context without `firebase-admin`, this means fetching the client ID token on the frontend and passing it as a separate argument to the Server Action for server-side verification via the Google Identity Toolkit REST API.
**Prevention:** Always implement explicit server-side authentication validation (e.g., ID token verification) in all Server Actions, passing the token as a separate argument outside the primary data payload schema (to avoid observability leakage).
