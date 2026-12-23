// Per-user limit on the Gemini-backed routes, so one account can't burn
// the whole API quota. In-memory and per server instance: on Vercel each
// warm instance counts separately, so treat it as a brake, not a hard cap.
import type { NextFunction, Request, Response } from 'express';

export function rateLimitPerUser({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, number[]>();
  return (_req: Request, res: Response, next: NextFunction) => {
    const userId: string = res.locals.user?.id ?? 'anonymous';
    const now = Date.now();
    const recent = (hits.get(userId) ?? []).filter(t => now - t < windowMs);
    if (recent.length >= limit) {
      const retryAfter = Math.ceil((windowMs - (now - recent[0]!)) / 1000);
      res.setHeader('Retry-After', String(retryAfter));
      return res.status(429).json({ error: 'Too many AI requests. Try again in a few minutes.' });
    }
    recent.push(now);
    hits.set(userId, recent);
    return next();
  };
}
