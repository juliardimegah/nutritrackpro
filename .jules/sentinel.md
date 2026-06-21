## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-18 - [Secure Next.js Server Actions with Explicit Authentication]
**Vulnerability:** The AI Server Actions (`analyzeFoodIntake` and `suggestCustomMealPlans`) lacked backend authentication checks, allowing them to be invoked publicly by anyone without being logged in.
**Learning:** Next.js Server Actions (`'use server'`) behave like public API endpoints by default. In a codebase without `firebase-admin`, securing them requires explicitly passing a Firebase `idToken` from the frontend and verifying it on the backend using the Google Identity Toolkit REST API (`accounts:lookup`).
**Prevention:** Always implement explicit token validation inside Server Actions before performing sensitive logic or interacting with external APIs (like Genkit), and ensure frontend calls fetch and pass `idToken` correctly.
