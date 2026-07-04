## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-18 - [Fix Missing Auth on analyzeFoodIntake]
**Vulnerability:** Next.js Server Actions `analyzeFoodIntake` lacked authentication checks, allowing any unauthenticated user to call them publicly.
**Learning:** Server Actions are publicly accessible endpoints by default and must be explicitly secured using Firebase ID token validation via the Google Identity Toolkit REST API.
**Prevention:** Always require and verify an `idToken` as an argument to sensitive Server Actions to prevent unauthorized execution.
