/**
 * @fileOverview Utilities for server-side verification of Firebase ID tokens
 * without using the firebase-admin SDK.
 */

/**
 * Verifies a Firebase ID token using the Google Identity Toolkit REST API.
 *
 * @param idToken The Firebase ID token to verify
 * @returns The decoded user information if valid
 * @throws Error if the token is invalid or missing
 */
export async function verifyIdToken(idToken?: string) {
  if (!idToken) {
    throw new Error('Unauthorized: Missing ID token');
  }

  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey) {
    throw new Error('Server configuration error: Missing Firebase API Key');
  }

  try {
    const response = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          idToken,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || data.error) {
      console.error('Token verification failed:', data.error || response.statusText);
      throw new Error('Unauthorized: Invalid ID token');
    }

    if (!data.users || data.users.length === 0) {
      throw new Error('Unauthorized: User not found');
    }

    return data.users[0];
  } catch (error) {
    if (error instanceof Error && error.message.startsWith('Unauthorized')) {
      throw error;
    }
    console.error('Error verifying token:', error);
    throw new Error('Unauthorized: Token verification failed');
  }
}
