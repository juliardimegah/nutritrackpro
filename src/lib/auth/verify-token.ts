export async function verifyToken(idToken: string): Promise<boolean> {
  if (!idToken) return false;

  try {
    const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
    if (!apiKey) {
      throw new Error('Firebase API key is not configured');
    }

    const response = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        idToken: idToken,
      }),
    });

    const data = await response.json();
    return !data.error && data.users && data.users.length > 0;
  } catch (error) {
    console.error('Error verifying token:', error);
    return false;
  }
}
