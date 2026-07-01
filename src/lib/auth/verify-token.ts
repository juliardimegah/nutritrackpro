export async function verifyToken(idToken: string): Promise<string> {
  if (!idToken) {
    throw new Error('No ID token provided');
  }

  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey) {
    throw new Error('Missing NEXT_PUBLIC_FIREBASE_API_KEY environment variable');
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
          idToken: idToken,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Firebase token verification failed:', errorData);
      throw new Error('Invalid or expired token');
    }

    const data = await response.json();

    if (!data.users || data.users.length === 0) {
      throw new Error('User not found in token verification response');
    }

    // Return the localId (uid)
    return data.users[0].localId;
  } catch (error) {
    console.error('Error verifying token:', error);
    throw new Error('Authentication failed');
  }
}
