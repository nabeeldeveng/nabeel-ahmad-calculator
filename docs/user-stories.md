# User Stories with Acceptance Criteria

Fields: G deaths, H days away cases, I job transfer or restriction cases, J other recordable cases, and hours worked. Unless a criterion says otherwise, the "normal year" is G 0, H 2, I 1, J 2 and hours 200000.

## S-1 (serves J-1, Implemented)

As a Safety Manager, I want TRIR and DART calculated from my Form 300A totals and hours worked, so that I get correct rates without building spreadsheet formulas.

- Given the normal year, when I press Calculate, then I see TRIR 5.0 and DART 3.0.
- Given all four case fields are 0 and hours are 200000, when I press Calculate, then I see TRIR 0.0 and DART 0.0.
- Given G 1, H 0, I 0, J 0 and hours 200000, when I press Calculate, then I see TRIR 1.0, DART 0.0, and the note "This total rate includes deaths (column G), as OSHA does. The BLS calculator leaves deaths out, so its total rate will be lower."
- Given G 0, H 1, I 0, J 0 and hours 800000 (exact rate 0.25), when I press Calculate, then I see TRIR 0.3 and DART 0.3.
- Given G 0, H 1, I 0, J 0 and hours 80000000 (exact rate 0.0025), when I press Calculate, then I see TRIR 0.0 and DART 0.0.
- Given the normal year with hours 200000.5, when I press Calculate, then I see TRIR 5.0 and DART 3.0.
- Given G, H, I and J are each 1000000 and hours are 1, when I press Calculate, then I see TRIR 800,000,000,000.0 and DART 400,000,000,000.0.
- Given the normal year with hours 1999, when I press Calculate, then I see TRIR 500.3, DART 300.2, and the warning "Hours worked are under 2,000, less than one full-time worker for a year, so these rates will look very high."
- Given the normal year with hours 2000, when I press Calculate, then I see TRIR 500.0 and DART 300.0 and no warning.
- Given the normal year, when I press Enter in any field instead of clicking Calculate, then I see the same rates.

## S-2 (serves J-2, Implemented)

As a Safety Manager, I want to see the working behind each rate, so that I can show exactly how it was calculated.

- Given the normal year, when I press Calculate, then I see "(0 + 2 + 1 + 2) x 200,000 / 200,000 = 5.0" under TRIR and "(2 + 1) x 200,000 / 200,000 = 3.0" under DART.
- Given the normal year with H 1000000 and I 2500, when I press Calculate, then the DART working reads "(1,000,000 + 2,500) x 200,000 / 200,000 = 1,002,500.0".
- Given the normal year with hours 200000.5, when I press Calculate, then the working ends "/ 200,000.5 = 5.0" for TRIR.

## S-3 (serves J-3, Implemented)

As a Records Clerk, I want every wrong field to tell me what is wrong and how to fix it, so that I can correct my typing before any rate is shown.

- Given hours are empty, when I press Calculate, then I see "Hours worked is required." and no rates.
- Given hours are "200,000", "1e6", "+5" or "abc", when I press Calculate, then I see "Hours worked must be a number without commas, for example 200000."
- Given J is "1,000", when I press Calculate, then I see "Other recordable cases (J) must be a number without commas, for example 3."
- Given H is "-1", when I press Calculate, then I see "Days away cases (H) cannot be negative."
- Given J is "2.5", when I press Calculate, then I see "Other recordable cases (J) must be a whole number."
- Given hours are "0" or "-0", when I press Calculate, then I see "Hours worked cannot be zero."
- Given hours are "0.5", when I press Calculate, then I see "Hours worked must be at least 1."
- Given I is "1000001", when I press Calculate, then I see "Job transfer or restriction cases (I) is too large." Given I is "1000000", the rates are shown.
- Given hours are "1000000000001", when I press Calculate, then I see "Hours worked is too large." Given hours are "1000000000000", the rates are shown.
- Given G is " 5 " with spaces, when I press Calculate, then it is accepted as 5.
- Given G is "abc" and hours are "0", when I press Calculate, then I see both field errors, the message "Please fix 2 errors below.", focus moves to the G field, and no rates are shown.
- Given a field has an error, when a screen reader reaches that field, then it reads the error with the field's label.

## S-4 (serves J-3, Implemented)

As a Records Clerk, I want old results and errors to clear as soon as I change a number, so that I never mistake an old result for the new one.

- Given rates are shown, when I change any field, then the rates disappear until I press Calculate again.
- Given errors are shown, when I change any field, then all errors and the summary disappear.
- Given I fixed every error, when I press Calculate, then I see the rates.

## S-5 (serves J-4, Not implemented)

As a Safety Manager, I want to compare my rates with the average for my industry, so that I can tell whether our record is good or bad.

- Given my rates are shown, when I choose my industry, then I see the latest BLS average TRIR and DART for that industry next to mine.
- Not built: this needs BLS data kept up to date, which is outside this assessment. The free BLS calculator does this comparison today.
