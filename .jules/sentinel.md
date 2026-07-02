## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-18 - [Fix Unauthenticated Server Action Execution]
**Vulnerability:** Next.js Server Actions `analyzeFoodIntake` and `suggestCustomMealPlans` lacked authentication, allowing any public user to trigger the AI models and potentially exhaust resources or access restricted capabilities.
**Learning:** Even if a Server Action isn't explicitly linked in the UI (like `suggestCustomMealPlans`), it still exists as a publicly accessible HTTP endpoint.
**Prevention:** All Server Actions that handle sensitive logic, user data, or costly external API calls (like Genkit) must strictly validate user authentication immediately (e.g., via `verifyIdToken`) before processing the request.
