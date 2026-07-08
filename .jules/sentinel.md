## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-18 - [Fix Missing Authentication on Server Actions]
**Vulnerability:** Next.js Server Actions `suggestCustomMealPlans` and `analyzeFoodIntake` were missing authentication, allowing anyone to execute them publicly.
**Learning:** Next.js Server Actions are publicly accessible endpoints by default. Even if not actively called from the frontend UI, they must explicitly validate authentication (e.g., via ID tokens) to prevent unauthorized execution.
**Prevention:** Always secure Server Actions using ID token validation (passed as a separate argument) when they should only be accessed by authenticated users. Use Google Identity Toolkit REST API for validation when `firebase-admin` is unavailable.
