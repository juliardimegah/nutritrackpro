export async function verifyIdToken(idToken: string): Promise<boolean> {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey) {
    throw new Error('Firebase API Key is missing');
  }

  try {
    const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ idToken }),
    });

    if (!res.ok) {
      console.error('Failed to verify ID token:', await res.text());
      return false;
    }

    const data = await res.json();
    return data.users && data.users.length > 0;
  } catch (error) {
    console.error('Error verifying ID token:', error);
    return false;
  }
}
