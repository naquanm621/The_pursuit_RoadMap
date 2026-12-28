// Google sign-in, verified on the server, and guest mode.
//
// Sign-in is ON when GOOGLE_CLIENT_ID is set and OFF (guest mode) when it
// isn't. Guest mode is a deliberate beta choice: the app has no accounts
// or stored data to protect, so the API is open and the per-user rate
// limit falls back to the caller's IP address. Setting GOOGLE_CLIENT_ID
// turns sign-in on for both the API and the UI (the UI reads it from
// /api/health), with no code change.
//
// The browser signs in with Google Identity Services and receives an ID
// token: a JWT signed by Google that says which account signed in and which
// app (our OAuth client ID) it was issued for. Every API call sends it as
// `Authorization: Bearer <token>`. Here we check the signature against
// Google's published keys plus the issuer, audience and expiry, so a client
// can't skip the check or forge an identity.
import { createRemoteJWKSet, jwtVerify, type JWTVerifyGetKey } from 'jose';
import type { NextFunction, Request, Response } from 'express';

export type GoogleUser = { id: string; email: string; name?: string };
export type ApiUser = GoogleUser | { id: string; guest: true };

export function googleClientId(): string | undefined {
  return process.env.GOOGLE_CLIENT_ID?.trim() || undefined;
}

const GOOGLE_ISSUERS = ['https://accounts.google.com', 'accounts.google.com'];
let keys: JWTVerifyGetKey = createRemoteJWKSet(
  new URL('https://www.googleapis.com/oauth2/v3/certs'),
);

// Tests sign their own tokens; this swaps in their public key.
export function setVerificationKeysForTesting(k: JWTVerifyGetKey) {
  keys = k;
}

export async function verifyGoogleIdToken(
  token: string,
  clientId: string,
): Promise<GoogleUser> {
  const { payload } = await jwtVerify(token, keys, {
    issuer: GOOGLE_ISSUERS,
    audience: clientId,
  });
  if (typeof payload.sub !== 'string' || typeof payload.email !== 'string') {
    throw new Error('Token is missing sub or email');
  }
  if (payload.email_verified !== true) {
    throw new Error('Google account email is not verified');
  }
  const user: GoogleUser = { id: payload.sub, email: payload.email };
  if (typeof payload.name === 'string') user.name = payload.name;
  return user;
}

export async function requireGoogleUser(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const clientId = googleClientId();
  if (!clientId) {
    // Guest mode: identify the caller by IP, only for rate limiting.
    const user: ApiUser = { id: `ip:${req.ip ?? 'unknown'}`, guest: true };
    res.locals.user = user;
    return next();
  }
  const header = req.headers.authorization ?? '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  if (!token) {
    return res.status(401).json({ error: 'Sign in required' });
  }
  try {
    res.locals.user = await verifyGoogleIdToken(token, clientId);
    return next();
  } catch {
    return res.status(401).json({ error: 'Sign-in expired or invalid. Please sign in again.' });
  }
}
