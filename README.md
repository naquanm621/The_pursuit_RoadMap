# Pursuit Roadmap

An AI-powered career roadmap for learners in an 8-week AI-native building
curriculum. Mark the weeks you've completed and add skills you already have;
the app maps them to a career trajectory, generates AI career paths that
branch off your progress, and checks your fit against real job descriptions.

**Live:** https://the-pursuit-road-map.vercel.app

## Features

- **Sign in with Google**: any Google account.
- **Onboarding**: enter skills you already have.
- **Interactive roadmap**: an 8-week curriculum map. Completing weeks draws
  your path and unlocks built-in career tracks.
- **AI career paths** (Gemini): career branches generated from your skills
  and gaps, each with required skills, "golden path" skills beyond the
  curriculum, and course suggestions.
- **Job description match**: paste a job post to get a match score, the
  skills you have, the skills to build, and a recommendation.
- **Job search links**: Indeed and LinkedIn searches for each path.
- Dark/light theme. The Journey Log AI tutor is a placeholder for a future
  feature.

There is no database: progress lives in the browser for the session and
resets on refresh.

## How it's built

| Part | Stack |
| --- | --- |
| Frontend | React 18, Vite 6, Tailwind CSS 4, Motion, Radix UI |
| API | Express 5 + TypeScript, served as Vercel Functions (`api/*.ts` -> `backend/src/app.ts`) |
| AI | Google Gemini (`@google/generative-ai`), with DuckDuckGo search results as context |
| Auth | Google Identity Services in the browser, ID tokens verified on the server with `jose` |
| Tests | Vitest |

```
frontend/src/
  App.tsx              picks the screen
  state/useAppState.ts all state, effects and handlers
  data/curriculum.ts   weeks, built-in paths, types
  views/               one component per screen; views/roadmap/ holds map parts
  lib/api.ts           POST helper that attaches the sign-in token
backend/src/
  app.ts               routes
  auth.ts              Google ID token verification
  rate-limit.ts        per-user limit on Gemini routes
  services/            Gemini calls and the trajectory engine
```

## Design decisions

**Sign-in is checked by the server, not the browser.** The Google button
gives the browser an ID token, a JWT signed by Google. Every API call sends
it, and `backend/src/auth.ts` verifies the signature against Google's public
keys, plus the issuer, the audience (this app's client ID) and the expiry.
Without a valid token the API returns 401, so skipping the login screen gets
you nothing. If `GOOGLE_CLIENT_ID` isn't configured, the API refuses every
request rather than running unprotected.

**Gemini usage is limited per user.** AI routes allow 30 calls per user per
10 minutes. The counter is in memory, so on Vercel each warm instance counts
separately: it's a brake on abuse, not an exact quota.

**Why primes for skill combinations?** Each curriculum skill gets a prime
(2, 3, 5, ..., 19), and a learner's weight is the product of their skills'
primes. By unique factorization, every combination of skills produces a
different number (the tests check all 256), and "has skills X and Y" becomes
one check: `weight % (pX * pY) === 0`. A bitmask (`1 << i` per skill,
`(mask & need) === need`) would do the same job and is the more common
choice. With 8 skills, the largest product is 9,699,690, far from
JavaScript's safe-integer limit. Past roughly 15 skills the product would
overflow, and a bitmask or `BigInt` would be the right switch.

## Run it locally

You need Node.js 18+, a Gemini API key, and a Google OAuth client ID.

1. **Create the Google client ID**: in Google Cloud Console, go to APIs &
   Services, then Credentials, then Create credentials, then OAuth client ID,
   with type **Web application**. Under *Authorized JavaScript origins*, add
   `http://localhost:5000` and your production URL.
2. **Configure**:
   ```bash
   cp backend/.env.example backend/.env      # GEMINI_API_KEY, GOOGLE_CLIENT_ID
   cp frontend/.env.example frontend/.env    # VITE_GOOGLE_CLIENT_ID (same ID)
   ```
3. **Start** both servers:
   ```bash
   npm install
   (cd backend && npm run dev)    # API on :3001
   (cd frontend && npm run dev)   # app on :5000, proxies /api to :3001
   ```

On Vercel, set `GEMINI_API_KEY`, `GOOGLE_CLIENT_ID` and
`VITE_GOOGLE_CLIENT_ID` in the project's environment variables.

## Checks

```bash
(cd backend && npm test)                                       # sign-in, rate limit, prime weighting
(cd frontend && npm run typecheck && npm run lint && npm run build)
```
