export async function verifyToken(idToken: string): Promise<boolean> {
  if (!idToken) return false;
  try {
    const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
    if (!apiKey) return false;

    const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken })
    });

    if (!res.ok) return false;
    const data = await res.json();
    return data.users && data.users.length > 0;
  } catch (err) {
    return false;
  }
}
