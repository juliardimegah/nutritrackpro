## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.
## 2024-06-02 - [Fix Missing Authentication on AI Endpoints]
**Vulnerability:** Next.js Server Actions `analyzeFoodIntake` and `suggestCustomMealPlans` lacked authentication checks, making them vulnerable to unauthorized, unauthenticated access.
**Learning:** Next.js Server Actions are public endpoints by default. Even without explicit front-end routing, they can be invoked directly by any client.
**Prevention:** All server actions that perform sensitive operations or access backend services must explicitly require and validate user authentication, e.g., via Firebase ID tokens passed as arguments.
