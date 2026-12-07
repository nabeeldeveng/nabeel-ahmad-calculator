import type { FieldErrors, FieldName, RawInputs, Validation } from "./types";

export const FIELD_LABELS: Record<FieldName, string> = {
  deaths: "Deaths (G)",
  daysAway: "Days away cases (H)",
  restricted: "Job transfer or restriction cases (I)",
  other: "Other recordable cases (J)",
  hours: "Hours worked",
};

export const FIELD_NAMES = Object.keys(FIELD_LABELS) as FieldName[];

// plain digits with an optional minus and decimal point; rejects commas, "+5" and "1e6"
const NUMBER_PATTERN = /^-?(\d+(\.\d*)?|\.\d+)$/;

// these limits keep every rate small enough for JavaScript numbers to stay exact
const MAX_CASES = 1_000_000;
const MIN_HOURS = 1;
const MAX_HOURS = 1_000_000_000_000;

const FULL_TIME_YEAR_HOURS = 2000;

function checkField(name: FieldName, text: string): { value: number } | { error: string } {
  const label = FIELD_LABELS[name];
  const isHours = name === "hours";
  const trimmed = text.trim();

  if (trimmed === "") return { error: `${label} is required.` };
  if (!NUMBER_PATTERN.test(trimmed)) {
    return { error: `${label} must be a number without commas, for example ${isHours ? "200000" : "3"}.` };
  }

  const value = Number(trimmed);
  if (value < 0) return { error: `${label} cannot be negative.` };
  if (!isHours && !Number.isInteger(value)) return { error: `${label} must be a whole number.` };
  if (isHours && value === 0) return { error: "Hours worked cannot be zero." };
  if (isHours && value < MIN_HOURS) return { error: "Hours worked must be at least 1." };
  if (value > (isHours ? MAX_HOURS : MAX_CASES)) return { error: `${label} is too large.` };

  return { value };
}

export function validateInputs(raw: RawInputs): Validation {
  const values: Partial<Record<FieldName, number>> = {};
  const errors: FieldErrors = {};

  for (const name of FIELD_NAMES) {
    const result = checkField(name, raw[name]);
    if ("error" in result) errors[name] = result.error;
    else values[name] = result.value;
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  const { deaths, daysAway, restricted, other, hours } = values as Record<FieldName, number>;
  return {
    ok: true,
    counts: { deaths, daysAway, restricted, other },
    hours,
    lowHours: hours < FULL_TIME_YEAR_HOURS,
  };
}
