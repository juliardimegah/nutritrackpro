## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-19 - [Fix Missing Authentication on AI Server Actions]
**Vulnerability:** Next.js Server Actions `analyzeFoodIntake` and `suggestCustomMealPlans` lacked authentication checks, making these AI endpoints publicly accessible without authorization.
**Learning:** Next.js Server Actions act as public endpoints by default. Even if restricted on the frontend, they require explicit server-side authentication validation. In this project, `idToken` MUST be passed as a separate function argument outside the Genkit payload schema (e.g. `SuggestCustomMealPlansInputSchema`) to prevent token leakage via Genkit observability logging.
**Prevention:** Always validate authentication (e.g., via Firebase ID tokens verified against Google Identity Toolkit REST API since `firebase-admin` is excluded) at the top of every Server Action before performing sensitive logic or calling LLM prompts.
