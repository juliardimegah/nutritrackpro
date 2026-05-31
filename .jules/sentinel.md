## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-18 - [Fix Unauthenticated Server Actions]
**Vulnerability:** Server Actions in Next.js are publicly accessible endpoints. The `analyzeFoodIntake` and `suggestCustomMealPlans` server actions lacked authentication, allowing anyone to call them.
**Learning:** Next.js Server Actions (`'use server'`) must explicitly validate authentication to prevent unauthorized execution. The project uses Firebase, so `idToken` must be explicitly verified server-side.
**Prevention:** Always require and verify `idToken` inside Server Actions using a Google Identity Toolkit REST API approach rather than relying solely on frontend state.
