import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createLocalJWKSet, exportJWK, generateKeyPair, SignJWT, type JWTPayload } from 'jose';
import type { Server } from 'node:http';
import { setVerificationKeysForTesting } from '../src/auth.js';
import { app } from '../src/app.js';

const CLIENT_ID = 'test-client.apps.googleusercontent.com';
let server: Server;
let base = '';
let signingKey: CryptoKey;
let otherKey: CryptoKey;

async function token(overrides: JWTPayload = {}, opts: { key?: CryptoKey; exp?: string } = {}) {
  return new SignJWT({ email: 'student@example.com', email_verified: true, name: 'Student', ...overrides })
    .setProtectedHeader({ alg: 'RS256', kid: 'test' })
    .setIssuer((overrides.iss as string) ?? 'https://accounts.google.com')
    .setAudience((overrides.aud as string) ?? CLIENT_ID)
    .setSubject((overrides.sub as string) ?? 'google-user-1')
    .setIssuedAt()
    .setExpirationTime(opts.exp ?? '1h')
    .sign(opts.key ?? signingKey);
}

const trajectory = (auth?: string) =>
  fetch(`${base}/api/trajectory`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...(auth ? { authorization: auth } : {}) },
    body: JSON.stringify({ skills: ['AI Fundamentals', 'Foundations & Automation'] }),
  });

beforeAll(async () => {
  const pair = await generateKeyPair('RS256');
  signingKey = pair.privateKey;
  otherKey = (await generateKeyPair('RS256')).privateKey;
  const jwk = { ...(await exportJWK(pair.publicKey)), kid: 'test', alg: 'RS256' };
  setVerificationKeysForTesting(createLocalJWKSet({ keys: [jwk] }));
  await new Promise<void>(resolve => {
    server = app.listen(0, () => resolve());
  });
  const addr = server.address();
  base = `http://127.0.0.1:${typeof addr === 'object' && addr ? addr.port : 0}`;
});
afterAll(() => server.close());
beforeEach(() => {
  process.env.GOOGLE_CLIENT_ID = CLIENT_ID;
  process.env.NODE_ENV = 'test';
});

describe('API sign-in', () => {
  it('keeps /api/health public', async () => {
    const res = await fetch(`${base}/api/health`);
    expect(res.status).toBe(200);
  });

  it('accepts a valid Google ID token', async () => {
    const res = await trajectory(`Bearer ${await token()}`);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ weight: 6, trajectoryName: 'AI Automation Initiate' });
  });

  it.each([
    ['no Authorization header', async () => undefined],
    ['a non-Bearer header', async () => 'Basic abc'],
    ['a garbage token', async () => 'Bearer not.a.jwt'],
    ['a token for another app (audience)', async () => `Bearer ${await token({ aud: 'someone-else' })}`],
    ['a token from another issuer', async () => `Bearer ${await token({ iss: 'https://evil.example' })}`],
    ['an expired token', async () => `Bearer ${await token({}, { exp: '-1m' })}`],
    ['a token signed with a different key', async () => `Bearer ${await token({}, { key: otherKey })}`],
    ['an unverified Google email', async () => `Bearer ${await token({ email_verified: false })}`],
  ])('rejects %s with 401', async (_label, auth) => {
    const res = await trajectory(await auth());
    expect(res.status).toBe(401);
  });

  it('reports sign-in mode on /api/health', async () => {
    const on = await (await fetch(`${base}/api/health`)).json();
    expect(on).toMatchObject({ signInRequired: true, googleClientId: CLIENT_ID });
    delete process.env.GOOGLE_CLIENT_ID;
    const off = await (await fetch(`${base}/api/health`)).json();
    expect(off).toMatchObject({ signInRequired: false, googleClientId: null });
  });

  it('lets guests in without a token when sign-in is off', async () => {
    delete process.env.GOOGLE_CLIENT_ID;
    const res = await trajectory();
    expect(res.status).toBe(200);
  });

  it('hides the screenshot-processing admin route in production', async () => {
    process.env.NODE_ENV = 'production';
    const res = await fetch(`${base}/api/process-curriculum`, {
      method: 'POST',
      headers: { authorization: `Bearer ${await token()}` },
    });
    expect(res.status).toBe(404);
  });
});
