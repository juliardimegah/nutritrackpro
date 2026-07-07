export async function verifyToken(idToken: string): Promise<string> {
  if (!idToken) {
    throw new Error('Unauthorized');
  }

  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey) {
    console.error('NEXT_PUBLIC_FIREBASE_API_KEY is missing');
    throw new Error('Unauthorized');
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
      throw new Error('Invalid token response');
    }

    const data = await response.json();
    if (!data.users || data.users.length === 0) {
      throw new Error('No user found for token');
    }

    return data.users[0].localId;
  } catch (error) {
    console.error('Error verifying token:', error);
    throw new Error('Unauthorized');
  }
}
