# Design: OSHA Injury Rate Calculator (KnowledgeCity take-home)

The design agreed before the build. The implementation plan is in plan.md.

## Why
- Safety managers and records clerks must turn a year's OSHA Form 300A numbers into injury rates (TRIR, DART) for clients, bids and audits.
- Today: by hand, in spreadsheets, or with the BLS calculator (data.bls.gov/iirc).
- Tested BLS on 2026-12-07. It gives no warning for impossible input (1 total case, 10 DART cases gives DART 10.0) and shows a "database unavailable" page for decimal hours, decimal cases, huge numbers and "1e6".
- Ours: correct rates from the 300A columns, clear errors, and the working shown for the user's own numbers.

## Goals
- Meet the assignment PDF and nothing more.

## Non-goals
- Industry benchmark comparison (BLS does this). Listed as a Not implemented story.
- Saving, history, export, multiple sites, LTIR, deciding which cases are recordable, deploy.

## Roles
- Safety Manager: uses the rates in reports and bids.
- Records Clerk: copies numbers from Form 300A and payroll.

## Inputs
| Field | Rule |
|---|---|
| G: deaths | whole number, 0 or more |
| H: days away cases | whole number, 0 or more |
| I: job transfer or restriction cases | whole number, 0 or more |
| J: other recordable cases | whole number, 0 or more |
| Hours worked | number above 0, decimals allowed |

## Outputs
- TRIR = (G + H + I + J) x 200,000 / hours
- DART = (H + I) x 200,000 / hours
- 1 decimal place, to match BLS.
- Working shown under each rate, e.g. "(0 + 2 + 1 + 2) x 200,000 / 200,000 = 5.0".
- TRIR includes deaths (column G), as OSHA does. Stated as an assumption in the README. When G is above 0, a note says BLS excludes deaths, so its total rate will differ.
- DART can never exceed TRIR, because its inputs are a subset of TRIR's.

## Errors and edge cases
- Empty field: "[Field] is required."
- Not a number (text, "200,000", "1e6"): "[Field] must be a number without commas, for example 200000." (example is 3 for case fields)
- Negative: "[Field] cannot be negative."
- Decimal case count: "[Field] must be a whole number."
- Hours = 0: "Hours worked cannot be zero."
- Hours between 0 and 1: "Hours worked must be at least 1."
- A case count above 1,000,000 or hours above 1,000,000,000,000: "[Field] is too large."
- These limits keep every rate exact. Bigger inputs gave wrong digits (found in step 3).
- All cases 0: valid, both rates 0.0.
- Hours under 2,000 (less than 1 full-time worker for a year): show the result plus a warning that the rate will look very high.
- All errors shown at once, next to their fields, and no result is shown.
- Rates are calculated when the user presses Calculate. Editing any field clears the old result and errors, so a stale result is never shown.
- Rounding: round half up to 1 decimal. Tests include a value that ends in 5.

## Approaches
- Next.js + TypeScript, one client page, no server code: chosen by the user.
- Vite + plain TypeScript: smaller, but the user picked Next.js.
- Single HTML file: simplest, but browsers block JS modules from file:// and testing is awkward.

## Stack
- Next.js (App Router, TypeScript), installed by the user with create-next-app. Rate maths and validation in a plain module, no API routes.
- Vitest unit tests for the maths and validation only.
- Node.js 20+. Run: `npm install`, `npm run dev`. Tests: `npm test`.

## Repo structure (as the PDF requires)
```
nabeel-ahmad-calculator/
  README.md
  src/
    app/page.tsx
    lib/rates.ts
    lib/rates.test.ts
  docs/
    app-roles.md
    jobs-to-be-done.md
    user-stories.md
  transcripts/
    session-01.md
```
- Next.js also needs config files at the root (package.json, tsconfig.json, next.config.ts). The PDF leaves the source layout to us, so this is fine.
- Leave out node_modules and .next.

## Left to the builder
- Exact wording of help text and the page layout.
- Exact Vitest cases, as long as every acceptance criterion with a number has one.
