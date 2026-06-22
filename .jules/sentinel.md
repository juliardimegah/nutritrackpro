## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-18 - [Fix Unauthenticated Next.js Server Actions]
**Vulnerability:** The `analyzeFoodIntake` and `suggestCustomMealPlans` server actions were publicly accessible without any authentication checks, allowing anyone to execute the AI workflows.
**Learning:** Next.js Server Actions (`'use server'`) are exposed as public API endpoints. If they perform sensitive operations or costly AI workflows, they must explicitly check authentication, even if the frontend only calls them when logged in. Furthermore, since Genkit observability tools may log arguments, sensitive credentials like `idToken` should be passed as separate arguments outside the main data schema.
**Prevention:** Always require and verify an `idToken` using `verifyIdToken` (via Google Identity Toolkit REST API) at the start of any server action that handles sensitive or expensive operations.

## 2025-05-18 - [Fix Server Action Authentication & Call Sites]
**Vulnerability:** Similar to previous vulnerabilities, `suggestCustomMealPlans` was updated to require authentication.
**Learning:** When making a breaking signature change to a Server Action for security (like requiring an `idToken`), it's crucial to verify if the function is actually called anywhere in the frontend codebase. In this case, `suggestCustomMealPlans` had no call sites in the `src/` directory, so no client-side updates were necessary. However, verifying the absence of call sites is just as important as updating them to ensure a safe build. Additionally, unrelated UI component changes should be avoided in security patches.
**Prevention:** Use `grep -rnw` to comprehensively search the codebase for all occurrences of the modified Server Action before concluding the fix. Keep security patches focused and avoid tangling them with general code refactoring or UI updates.
