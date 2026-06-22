/**
 * Verifies a Firebase ID token using the Google Identity Toolkit REST API.
 * This is used for server-side verification without needing firebase-admin.
 */

export async function verifyIdToken(idToken: string): Promise<any> {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey) {
    throw new Error('Firebase API key is missing');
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
    throw new Error(`Invalid ID token: ${errorData.error?.message || response.statusText}`);
  }

  const data = await response.json();
  if (!data.users || data.users.length === 0) {
    throw new Error('User not found in token verification');
  }

  return data.users[0];
}
