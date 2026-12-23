import { describe, expect, it } from 'vitest';
import type { NextFunction, Request, Response } from 'express';
import { rateLimitPerUser } from '../src/rate-limit.js';

function call(mw: ReturnType<typeof rateLimitPerUser>, userId: string) {
  let status = 200;
  let passed = false;
  const res = {
    locals: { user: { id: userId } },
    setHeader: () => res,
    status: (s: number) => { status = s; return res; },
    json: () => res,
  } as unknown as Response;
  mw({} as Request, res, (() => { passed = true; }) as NextFunction);
  return passed ? 200 : status;
}

describe('rateLimitPerUser', () => {
  it('allows up to the limit, then returns 429', () => {
    const mw = rateLimitPerUser({ limit: 3, windowMs: 60_000 });
    expect([1, 2, 3, 4].map(() => call(mw, 'a'))).toEqual([200, 200, 200, 429]);
  });

  it('counts each user separately', () => {
    const mw = rateLimitPerUser({ limit: 1, windowMs: 60_000 });
    expect(call(mw, 'a')).toBe(200);
    expect(call(mw, 'b')).toBe(200);
    expect(call(mw, 'a')).toBe(429);
  });
});
