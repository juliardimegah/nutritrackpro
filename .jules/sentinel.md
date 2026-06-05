## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-06-05 - [Unauthenticated Server Actions in Next.js]
**Vulnerability:** Server Actions in `src/ai/flows/` (like `analyzeFoodIntake` and `suggestCustomMealPlans`) were publicly accessible endpoints without authentication checks, allowing unauthorized access and potential Genkit API abuse.
**Learning:** Next.js Server Actions are public API endpoints by default. Even if not directly exposed in the UI or if they lack frontend call sites, they can be invoked externally. Furthermore, because `firebase-admin` is not used in this project, Firebase ID tokens must be explicitly fetched on the client and passed as separate arguments (outside of Genkit's Zod schema logging) to be manually validated on the server via the Google Identity Toolkit REST API.
**Prevention:** Always require and validate an `idToken` parameter using `accounts:lookup` for sensitive or resource-intensive Server Actions to ensure they are protected.
