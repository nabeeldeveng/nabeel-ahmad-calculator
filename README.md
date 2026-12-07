# OSHA Injury Rate Calculator

A browser calculator that turns one year of OSHA Form 300A numbers into the two injury rates US employers are asked for most: TRIR (total recordable incident rate) and DART (days away, restricted or transferred rate).

Live version: https://nabeel-ahmad-calculator-atqi.vercel.app/ (deployed on Vercel from this repo; the local setup below needs no accounts).

## Who it is for and why

- **Safety Managers** at US sites who must give injury rates to clients, bid reviewers and auditors.
- **Records Clerks** who copy the Form 300A totals and payroll hours.
- KnowledgeCity's customers include manufacturing, construction, logistics and government teams who keep OSHA records, so this is a real job for them.
- Today people use spreadsheets or the free BLS calculator (https://data.bls.gov/iirc/). Testing BLS on 2026-12-07 showed it accepts impossible input (1 total case with 10 DART cases gives a DART rate of 10.0) and shows a "database unavailable" page for decimal hours such as 200000.5.
- This calculator checks every input, shows clear errors, and shows the working behind each rate.

See `docs/` for the app roles, jobs to be done and user stories.

## Formulas

- TRIR = (G + H + I + J) x 200,000 / hours worked
- DART = (H + I) x 200,000 / hours worked
- G deaths, H days away cases, I job transfer or restriction cases, J other recordable cases, all from Form 300A.
- 200,000 is 100 full-time employees x 40 hours x 50 weeks.
- Sources: OSHA forms package and rate worksheet (https://www.osha.gov/sites/default/files/OSHA-RK-Forms-Package.pdf), OSHA DART FAQ (https://www.osha.gov/node/999877590), BLS calculator (https://data.bls.gov/iirc/).

## Prerequisites

- Node.js 20.9 or newer
- pnpm. If you don't have it: `corepack enable pnpm`

## Install and start

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Tests

```bash
pnpm test
```

Unit tests cover the rate maths and every input check (`src/lib/*.test.ts`). The page behaviour was checked by hand in the browser against the acceptance criteria in `docs/user-stories.md`.

## AI tool and model

- Claude Code, model Claude Opus 5.5. Session transcripts are in `transcripts/`.

## Done by hand

- Created the project with `pnpm create next-app` (TypeScript, ESLint, App Router, `src/` folder, no Tailwind).
- Deployed to Vercel by importing the GitHub repo (no code or config changes).
- No app code was changed by hand. All other code was written by Claude Code.

## Assumptions

- US OSHA rules only. The user already knows which cases are recordable; the app does not decide that.
- TRIR includes deaths (column G), as OSHA does. The BLS calculator leaves deaths out, so the app shows a note when G is above 0.
- Rates are shown to 1 decimal (matching BLS), rounded half up.
- Numbers with commas such as "200,000" are rejected with a clear message rather than guessed at.
- Limits: each case count up to 1,000,000, hours from 1 to 1,000,000,000,000. These keep every rate exact; much larger inputs gave wrong digits in JavaScript.
- Hours under 2,000 (less than one full-time worker for a year) still give a result, with a warning that the rates will look very high.
- Rates are calculated when the user presses Calculate. Changing any field clears the old result.
- `docs/design.md` and `docs/plan.md` are the design and build plan agreed before coding.
