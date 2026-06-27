## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-18 - [Secure Next.js Server Actions with Authentication]
**Vulnerability:** Server Actions in `src/ai/flows/` (`analyzeFoodIntake`, `suggestCustomMealPlans`) lacked authentication validation, exposing backend AI Genkit logic to unauthenticated public access.
**Learning:** Next.js Server Actions are public API endpoints by default. Even if a Server Action isn't actively called from the frontend, it can be executed publicly unless explicitly secured.
**Prevention:** Always require and validate an authentication token (like a Firebase ID token) inside the Server Action handler before executing core logic. Because the project does not use `firebase-admin`, use the Google Identity Toolkit REST API (`accounts:lookup`) to securely verify the token on the server-side.
