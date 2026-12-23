// The signed-in user's Google ID token, kept in memory only (the app has no
// database and already resets on refresh). api.ts attaches it to every call.

export type SignedInUser = { email: string; name: string; picture?: string };

let idToken: string | null = null;
let onExpired: (() => void) | null = null;

export function setSession(token: string | null) {
  idToken = token;
}

export function getIdToken() {
  return idToken;
}

// The app registers what to do when the server rejects the token
// (expired after ~1 hour, or revoked): send the user back to sign in.
export function onSessionExpired(handler: () => void) {
  onExpired = handler;
}

export function sessionExpired() {
  idToken = null;
  onExpired?.();
}

// Reads the display fields from the token. This is NOT verification: the
// server checks the signature on every request. The browser only needs the
// name and email to show who is signed in.
export function readUserFromToken(token: string): SignedInUser {
  const payload = JSON.parse(
    atob(token.split('.')[1]!.replace(/-/g, '+').replace(/_/g, '/')),
  ) as { email?: string; name?: string; picture?: string };
  return {
    email: payload.email ?? '',
    name: payload.name ?? payload.email ?? '',
    ...(payload.picture ? { picture: payload.picture } : {}),
  };
}
