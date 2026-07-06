## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-18 - [Fix Missing Authentication on AI Server Actions]
**Vulnerability:** Next.js Server Actions (`analyzeFoodIntake` and `suggestCustomMealPlans`) lacked authentication checks, making them publicly accessible endpoints. This allowed unauthenticated users to trigger Genkit AI flows, leading to potential abuse, resource exhaustion, and security risks.
**Learning:** In Next.js, Server Actions are publicly exposed by default. Even if not currently called from the UI (like `suggestCustomMealPlans`), they must explicitly validate authentication. In this Firebase architecture (without `firebase-admin`), ID tokens must be explicitly passed from the frontend and verified server-side using the Google Identity Toolkit REST API. The token should not be in the Genkit payload schema (e.g. `zod` object) to avoid token leakage in observability logs.
**Prevention:** Always require and validate authentication (e.g., Firebase ID tokens via REST API) as separate arguments on all sensitive Server Actions to prevent unauthorized public execution and token leakage.
