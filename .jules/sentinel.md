## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-18 - [Secure Next.js Server Actions with ID Tokens]
**Vulnerability:** Next.js Server Actions (e.g., `analyzeFoodIntake`, `suggestCustomMealPlans`) were missing authentication checks, allowing public access and potential abuse of AI features. Standard code review suggestions might recommend `firebase-admin`, but it is excluded from this project.
**Learning:** Because `firebase-admin` is not installed, Firebase Client ID tokens must be explicitly fetched on the frontend, passed as separate arguments to Server Actions (outside the Genkit payload schema to prevent leakage), and verified server-side using the Google Identity Toolkit REST API.
**Prevention:** Always require and verify `idToken` using `verifyIdToken` in Server Actions to enforce authentication and prevent unauthorized access.
