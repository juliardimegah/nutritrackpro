## 2025-05-18 - [Fix Hardcoded Firebase Credentials]
**Vulnerability:** Firebase credentials were hardcoded in `src/firebase/config.ts`.
**Learning:** In this Next.js app, relying on silent failures or implicit typing for configuration allows misconfigured deployments to succeed but fail confusingly at runtime. Explicit runtime checking for config ensures errors are caught immediately when credentials are missing.
**Prevention:** Use environment variables for all secrets, and add explicit validation checks (`throw new Error(...)`) in configuration files to verify that essential keys are present at startup/initialization.

## 2025-05-18 - [Fix Unauthenticated Server Actions]
**Vulnerability:** Next.js Server Actions were implemented without explicit authentication checks, making them susceptible to unauthorized public access.
**Learning:** Next.js Server Actions are essentially public endpoints. When using them, especially those performing sensitive operations or relying on cloud services (like Genkit), implicit authentication does not carry over. Genkit functions can inadvertently leak tokens if they are passed within the data payload due to observability logging.
**Prevention:** Always verify authentication explicitly at the beginning of Server Actions. Use the Google Identity Toolkit REST API (`accounts:lookup`) to verify Firebase ID tokens on the backend, and pass the `idToken` as a separate, distinct argument to the Server Action (outside of the primary data schema) to prevent leakage via Genkit observability tools.
