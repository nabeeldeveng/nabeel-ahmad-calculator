# Build Plan

Design: docs/design.md. Rules: CLAUDE.md.

## 1. Rate maths
- Add Vitest.
- Write tests first: TRIR and DART for a normal year, all zeros, deaths counted in TRIR, values ending in 5 round up (0.25, 1.15, 4.35), large numbers show with commas.
- Write the maths so the tests pass.

## 2. Input checks
- Write tests first for every error: empty, not a number ("200,000", "1e6", "+5", text), negative, decimal case count, zero hours, too large.
- Edge cases: spaces around a number are fine, "-0" hours counts as zero, exactly 1 million cases and exactly 1 hour are allowed, the largest inputs still give an exact rate, exactly 2,000 hours gives no warning, all errors show together.
- Write the checks so the tests pass.

## 3. Calculator page
- One form: four case fields (G, H, I, J), hours, and a Calculate button.
- Text inputs, not number inputs, so our own checks always run.
- Show both rates, the working, the deaths note and the low-hours warning.
- Errors show next to each field, with a short summary, and focus moves to the first bad field.
- Changing any field clears the old result and errors.
- Check by hand with the keyboard only and with a screen reader.

## 4. Docs and README
- Write app roles, jobs to be done and user stories in the PDF's format.
- Mark industry comparison as Not implemented.
- Check every Implemented story against the running app.
- README: what it is and who it's for, setup with pnpm, how to run tests, formulas with OSHA and BLS links, AI tool and model, what was done by hand, assumptions.

## 5. Send
- Export every session, this one included, into transcripts/.
- Clone the repo fresh and follow the README to make sure it works.
- Push to GitHub and email the link.
