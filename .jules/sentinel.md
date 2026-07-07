## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-18 - [Fix Missing Authentication in Server Actions]
**Vulnerability:** Next.js Server Actions used for Genkit AI flows (`analyzeFoodIntake`, `suggestCustomMealPlans`) were publicly accessible without any authentication checks, allowing anonymous users to trigger AI generation and consume resources.
**Learning:** Next.js Server Actions are public API endpoints by default. Even if not currently called from the UI, their existence exposes the functionality. In projects using Firebase Client SDK without `firebase-admin`, tokens must be passed manually and verified via the Google Identity Toolkit REST API.
**Prevention:** Always require authentication on Server Actions that perform sensitive operations or consume resources. Pass the Firebase ID token explicitly (e.g., as an extra function argument rather than in the data payload to avoid Genkit logging it) and verify it server-side using `accounts:lookup` before proceeding with the action logic.
