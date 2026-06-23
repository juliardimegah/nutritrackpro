import { firebaseConfig } from '@/firebase/config';

export async function verifyIdToken(idToken: string) {
  if (!idToken) {
    throw new Error('No ID token provided');
  }

  const projectId = firebaseConfig.projectId;
  const apiKey = firebaseConfig.apiKey;
  const url = `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ idToken }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`Failed to verify ID token: ${errorData.error?.message || response.statusText}`);
  }

  const data = await response.json();

  if (!data.users || data.users.length === 0) {
    throw new Error('Invalid ID token');
  }

  return data.users[0];
}
