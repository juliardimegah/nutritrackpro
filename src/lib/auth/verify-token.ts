/**
 * Verifies a Firebase ID token using the Google Identity Toolkit REST API.
 * This is used instead of firebase-admin to minimize serverless function size
 * and because firebase-admin is not installed in this project.
 */
export async function verifyIdToken(idToken: string) {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey) {
    throw new Error('Server configuration error: Missing Firebase API Key.');
  }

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
    throw new Error('Unauthorized: Invalid token.');
  }

  const data = await response.json();
  if (!data.users || data.users.length === 0) {
    throw new Error('Unauthorized: User not found.');
  }

  return data.users[0];
}
