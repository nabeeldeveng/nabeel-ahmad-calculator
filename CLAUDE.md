@AGENTS.md

# OSHA Injury Rate Calculator

KnowledgeCity take-home assessment. A browser calculator that turns a year's OSHA Form 300A numbers into injury rates for safety managers and records clerks.

## How to talk to me
- Keep replies short, in plain simple words, as bullet points.
- Ask me before any big decision.

## Keep it minimal
- Build only what the assessment requires. No extras (benchmarks, saving, export, deploy, extra libraries).
- Ideas we skip go in docs/user-stories.md as "Not implemented", not in code.
- Runs locally with no paid accounts, API keys or server code. One client page.

## Formulas
- TRIR = (G + H + I + J) x 200,000 / hours worked
- DART = (H + I) x 200,000 / hours worked
- 200,000 = 100 full-time workers x 40 hours x 50 weeks.
- TRIR includes deaths (G), as OSHA does. When G > 0, note that BLS excludes deaths so its total rate will differ.
- Show 1 decimal (matches BLS), round half up. Show the working under each rate.

## Input rules
- G deaths, H days-away cases, I job transfer or restriction cases, J other recordable cases: whole numbers, 0 or more.
- Hours worked: number above 0, decimals allowed.
- Errors: empty, not a number ("200,000", "1e6", text), negative, decimal case count, zero hours, hours under 1, a case count over 1,000,000, hours over 1,000,000,000,000.
- These limits keep every rate exact in JavaScript numbers. Don't raise them.
- All errors shown at once next to their fields; no result while any error exists.
- All cases 0 is valid (0.0). Hours under 2,000: show the result plus a warning.
- Calculate on button press. Editing any field clears the old result and errors.

## Accessibility
- Every input has a visible label tied to it.
- Everything works with the keyboard only, including Enter to calculate.
- Errors are linked to their fields and announced by screen readers.

## Coding rules
- Keep it simple. No code we don't need right now.
- The maths and validation are pure functions in src/lib, reusable and unit tested.
- Small components, each doing one job.
- Shared types live in src/lib/types.ts. A component's own props stay in that component.

## Repo structure (fixed by the assessment)
```
README.md
src/            app code (src/app, src/components, src/lib)
docs/           app-roles.md, jobs-to-be-done.md, user-stories.md, design.md, plan.md
transcripts/    session-01.md, ...
```
Leave out node_modules and .next.

## Tooling
- pnpm only, never npm or yarn.
- Never commit. I commit everything myself at the end.
- Add tools (Vitest, folders) only when a task needs them.
