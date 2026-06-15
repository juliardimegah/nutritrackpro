export async function verifyIdToken(idToken: string): Promise<any> {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey) {
    throw new Error('Firebase API Key is missing');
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

    if (!response.ok) {
      console.error('Token verification failed:', data.error?.message);
      throw new Error('Unauthorized'); // Generic safe message
    }

    if (!data.users || data.users.length === 0) {
      console.error('No users found in token verification response');
      throw new Error('Unauthorized'); // Generic safe message
    }

    return data.users[0];
  } catch (error) {
    console.error('Error verifying token:', error);
    throw new Error('Unauthorized'); // Generic safe message
  }
}
