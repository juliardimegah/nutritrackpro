## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.
## 2025-05-18 - [Fix Missing Authentication on Server Actions]
**Vulnerability:** Next.js Server Actions `analyzeFoodIntake` and `suggestCustomMealPlans` were publicly accessible endpoints without authentication, allowing unauthorized users to execute AI flows and potentially exhaust resources or access restricted capabilities.
**Learning:** Next.js Server Actions are public API endpoints by default. Even if not actively linked from the frontend UI (like `suggestCustomMealPlans`), they must explicitly validate authentication to prevent unauthorized execution. Without `firebase-admin`, tokens must be passed from the client and verified via the Google Identity Toolkit REST API.
**Prevention:** Always require and validate an `idToken` (or session cookie) within the execution context of every sensitive Server Action before proceeding with any business logic.
