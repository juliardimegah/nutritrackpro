## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-22 - [Secure Unauthenticated Server Actions Exposing AI Flows]
**Vulnerability:** The Next.js Server Actions `analyzeFoodIntake` and `suggestCustomMealPlans` inside `src/ai/flows/` were missing authentication checks. Although they are not traditional API routes, Server Actions are publicly accessible endpoints. This allowed unauthenticated users to execute backend AI logic, potentially leading to unauthorized access and quota abuse.
**Learning:** In Next.js, Server Actions are publicly exposed by default. When an application uses an architecture without a traditional admin SDK (e.g., this app specifically avoids `firebase-admin`), custom token validation logic MUST be integrated into each Server Action that should be protected.
**Prevention:** Always require and validate an explicit authentication token (like a Firebase ID token) using a secure backend mechanism (like Google Identity Toolkit REST API) at the very top of sensitive Server Actions, returning an error or throwing before any core logic runs. Ensure the token is passed as a separate argument outside of Zod validation payloads.
