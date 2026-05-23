export async function verifyIdToken(idToken: string) {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey) {
    throw new Error('NEXT_PUBLIC_FIREBASE_API_KEY is not set');
  }

  const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idToken }),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    console.error('Token verification failed:', errorData);
    throw new Error('Invalid ID token');
  }

  const data = await res.json();
  if (!data.users || data.users.length === 0) {
    throw new Error('User not found');
  }

  return {
    uid: data.users[0].localId,
    email: data.users[0].email,
  };
}
