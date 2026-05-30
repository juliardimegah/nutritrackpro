## 2024-05-30 - [Information Exposure] Prevent leaking raw error details in user-facing toasts
**Vulnerability:** The application was exposing `error.message` directly to the user during registration failure, which could potentially leak sensitive information about the backend or cause confusion with un-localized, technical errors (CWE-200).
**Learning:** Always validate error messages and use predefined mappings rather than exposing the raw `Error` object to the UI, especially for authentication flows that might include stack traces or Firebase API implementation details in the message field.
**Prevention:** Always map error codes or known patterns to a localized and general error dictionary rather than using `error.message`.
