export async function verifyToken(idToken: string | undefined): Promise<any> {
  if (!idToken) {
    throw new Error('Unauthorized');
  }

  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey) {
    throw new Error('Server configuration error');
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
      console.error('Failed to verify token', await response.text());
      throw new Error('Unauthorized');
    }

    const data = await response.json();
    if (!data.users || data.users.length === 0) {
      throw new Error('Unauthorized');
    }

    return data.users[0];
  } catch (error) {
    console.error('Token verification error:', error);
    throw new Error('Unauthorized');
  }
}
