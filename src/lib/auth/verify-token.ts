/**
 * Utility to verify Firebase ID tokens using the Google Identity Toolkit REST API.
 * This is used in Next.js Server Actions because firebase-admin is not available.
 */

export async function verifyIdToken(idToken: string | undefined): Promise<any> {
  if (!idToken) {
    throw new Error('Unauthorized'); // Generic safe error
  }

  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey) {
    console.error('CRITICAL: NEXT_PUBLIC_FIREBASE_API_KEY is not set');
    throw new Error('Internal Server Error');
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

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Firebase token verification failed:', errorData);
      throw new Error('Unauthorized'); // Fail securely
    }

    const data = await response.json();
    if (!data.users || data.users.length === 0) {
      console.error('Firebase token verification succeeded but no user data returned');
      throw new Error('Unauthorized');
    }

    return data.users[0];
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error);
    throw new Error('Unauthorized');
  }
}
