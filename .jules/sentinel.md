## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.
## 2024-06-11 - [Add Authentication to Public Server Actions]
**Vulnerability:** Next.js Server Actions `analyzeFoodIntake` and `suggestCustomMealPlans` were publicly accessible endpoints, allowing anyone to execute backend logic and potentially incur AI API costs without authentication.
**Learning:** Next.js Server Actions are public endpoints by default. Even if not actively linked from the frontend UI (like `suggestCustomMealPlans`), they must explicitly validate authentication to prevent unauthorized execution. Because `firebase-admin` is not used in this project, Firebase ID tokens must be manually verified using the Google Identity Toolkit REST API.
**Prevention:** Always require an authentication token (e.g., `idToken`) as an explicit argument for all Server Actions and validate it server-side before proceeding with the action logic.
