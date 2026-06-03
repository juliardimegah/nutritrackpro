export async function verifyIdToken(idToken: string) {
  if (!process.env.NEXT_PUBLIC_FIREBASE_API_KEY) {
    throw new Error('NEXT_PUBLIC_FIREBASE_API_KEY is required for token verification');
  }

  const response = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${process.env.NEXT_PUBLIC_FIREBASE_API_KEY}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ idToken }),
    }
  );

  if (!response.ok) {
    throw new Error('Invalid ID token');
  }

  const data = await response.json();
  if (!data.users || data.users.length === 0) {
    throw new Error('Invalid ID token');
  }

  return data.users[0];
}
