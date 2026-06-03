## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.
## 2025-05-18 - [Fix Missing Authentication on AI Server Actions]
**Vulnerability:** Next.js Server Actions `analyzeFoodIntake` and `suggestCustomMealPlans` lacked authentication checks, making them vulnerable to public/unauthorized execution.
**Learning:** Next.js Server Actions are publicly accessible endpoints by default. Even if not actively called from the frontend UI, they must explicitly validate authentication (e.g., via ID tokens) to prevent unauthorized execution.
**Prevention:** Always verify Firebase ID tokens in Server Actions using the Google Identity Toolkit REST API (`src/lib/auth/verify-token.ts`), as `firebase-admin` is intentionally not included in this project. Do not rely on "security theater" checks and remember to pass the token as a separate argument outside of Zod schemas (for observability).
