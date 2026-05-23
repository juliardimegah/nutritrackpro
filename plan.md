1. **Create `src/lib/auth/verify-token.ts`**
   - Implement `verifyIdToken` using Google Identity Toolkit REST API to verify Firebase tokens without `firebase-admin`.
2. **Secure `analyzeFoodIntake` Server Action**
   - Modify `src/ai/flows/analyze-food-intake.ts` to accept `idToken` as a separate argument.
   - Verify the `idToken` before executing `analyzeFoodIntakeFlow`.
3. **Secure `suggestCustomMealPlans` Server Action**
   - Modify `src/ai/flows/suggest-custom-meal-plans.ts` to accept `idToken` as a separate argument.
   - Verify the `idToken` before executing `suggestCustomMealPlansFlow`.
4. **Update Frontend Caller (`src/components/dietary-log.tsx`)**
   - Use `const auth = useAuth()` to get the current user.
   - Retrieve the token via `await auth.currentUser?.getIdToken()` and pass it to `analyzeFoodIntake`.
5. **Update `.jules/sentinel.md`**
   - Add a critical security learning about unauthenticated Server Actions and token leakage prevention.
6. **Complete pre-commit steps**
   - Ensure proper testing, verification, review, and reflection are done.
7. **Submit the change**
   - Commit as `🛡️ Sentinel: [CRITICAL] Fix Auth Bypass in Server Actions`.
