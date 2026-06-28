/**
 * @fileOverview Verifies Firebase ID tokens server-side using the Google Identity Toolkit REST API.
 */

export async function verifyToken(idToken: string): Promise<any> {
  if (!idToken) {
    throw new Error('No ID token provided');
  }

  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey) {
    throw new Error('NEXT_PUBLIC_FIREBASE_API_KEY is required for server-side verification');
  }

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
    throw new Error('Invalid or expired ID token');
  }

  const data = await response.json();
  if (!data.users || data.users.length === 0) {
    throw new Error('No user found for the provided token');
  }

  return data.users[0];
}
