/**
 * Verifies a Firebase ID token using the Google Identity Toolkit REST API.
 * This is used instead of firebase-admin to keep the bundle small and avoid
 * node-specific dependencies when deploying on serverless environments.
 */
export async function verifyIdToken(idToken: string) {
  if (!idToken) {
    throw new Error('ID token is required for verification.');
  }

  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey) {
    throw new Error('NEXT_PUBLIC_FIREBASE_API_KEY is not configured.');
  }

  try {
    const response = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ idToken }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Token verification failed:', errorData);
      throw new Error('Invalid or expired ID token.');
    }

    const data = await response.json();
    if (!data.users || data.users.length === 0) {
      throw new Error('Token does not correspond to a valid user.');
    }

    return data.users[0];
  } catch (error) {
    console.error('Error verifying ID token:', error);
    throw new Error('Authentication failed.');
  }
}
