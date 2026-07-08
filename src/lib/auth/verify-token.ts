export async function verifyIdToken(idToken: string | undefined): Promise<boolean> {
  if (!idToken) {
    return false;
  }

  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey) {
    console.error("Firebase API key missing in environment variables for token verification.");
    return false;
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
      const errorData = await response.json();
      console.error("Token verification failed:", errorData.error?.message || response.statusText);
      return false;
    }

    const data = await response.json();
    if (!data.users || data.users.length === 0) {
      console.error("Token verification failed: No user found.");
      return false;
    }

    // Token is valid and belongs to a user
    return true;
  } catch (error) {
    console.error("Error during token verification:", error);
    return false;
  }
}
