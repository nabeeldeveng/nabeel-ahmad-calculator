import { describe, expect, it } from "vitest";
import type { RawInputs } from "./types";
import { validateInputs } from "./validate";

const valid: RawInputs = { deaths: "0", daysAway: "2", restricted: "1", other: "2", hours: "200000" };

function errorsOf(raw: RawInputs) {
  const result = validateInputs(raw);
  if (result.ok) throw new Error("expected errors");
  return result.errors;
}

describe("valid input", () => {
  it("returns numbers for a normal year", () => {
    expect(validateInputs(valid)).toEqual({
      ok: true,
      counts: { deaths: 0, daysAway: 2, restricted: 1, other: 2 },
      hours: 200000,
      lowHours: false,
    });
  });

  it("accepts spaces around a number", () => {
    expect(validateInputs({ ...valid, deaths: " 5 " })).toMatchObject({ ok: true, counts: { deaths: 5 } });
  });

  it("accepts decimal hours", () => {
    expect(validateInputs({ ...valid, hours: "200000.5" })).toMatchObject({ ok: true, hours: 200000.5 });
  });

  it("accepts all cases zero", () => {
    expect(validateInputs({ ...valid, daysAway: "0", restricted: "0", other: "0" }).ok).toBe(true);
  });
});

describe("errors", () => {
  it("requires every field", () => {
    expect(errorsOf({ ...valid, hours: "" }).hours).toBe("Hours worked is required.");
    expect(errorsOf({ ...valid, deaths: "   " }).deaths).toBe("Deaths (G) is required.");
  });

  it.each(["abc", "200,000", "1e6", "+5", "5-", "1.2.3"])("rejects %s as not a number", (bad) => {
    expect(errorsOf({ ...valid, hours: bad }).hours).toBe(
      "Hours worked must be a number without commas, for example 200000.",
    );
  });

  it("gives a case-sized example for case fields", () => {
    expect(errorsOf({ ...valid, other: "1,000" }).other).toBe(
      "Other recordable cases (J) must be a number without commas, for example 3.",
    );
  });

  it("rejects negative values", () => {
    expect(errorsOf({ ...valid, daysAway: "-1" }).daysAway).toBe("Days away cases (H) cannot be negative.");
    expect(errorsOf({ ...valid, hours: "-200000" }).hours).toBe("Hours worked cannot be negative.");
  });

  it("rejects decimal case counts", () => {
    expect(errorsOf({ ...valid, other: "2.5" }).other).toBe("Other recordable cases (J) must be a whole number.");
  });

  it("rejects zero hours, including -0", () => {
    expect(errorsOf({ ...valid, hours: "0" }).hours).toBe("Hours worked cannot be zero.");
    expect(errorsOf({ ...valid, hours: "-0" }).hours).toBe("Hours worked cannot be zero.");
  });

  it("allows hours up to exactly 1 trillion but not more", () => {
    expect(validateInputs({ ...valid, hours: "1000000000000" }).ok).toBe(true);
    expect(errorsOf({ ...valid, hours: "1000000000001" }).hours).toBe("Hours worked is too large.");
  });

  it("allows hours down to exactly 1 but not less", () => {
    expect(validateInputs({ ...valid, hours: "1" }).ok).toBe(true);
    expect(errorsOf({ ...valid, hours: "0.5" }).hours).toBe("Hours worked must be at least 1.");
  });

  it("allows a case count up to exactly 1 million but not more", () => {
    expect(validateInputs({ ...valid, restricted: "1000000" }).ok).toBe(true);
    expect(errorsOf({ ...valid, restricted: "1000001" }).restricted).toBe(
      "Job transfer or restriction cases (I) is too large.",
    );
  });

  it("reports every bad field at once", () => {
    const errors = errorsOf({ deaths: "", daysAway: "x", restricted: "-1", other: "1.5", hours: "0" });
    expect(Object.keys(errors).sort()).toEqual(["daysAway", "deaths", "hours", "other", "restricted"]);
  });

  it("reports only the bad field", () => {
    expect(Object.keys(errorsOf({ ...valid, hours: "0" }))).toEqual(["hours"]);
  });
});

describe("low hours warning", () => {
  it("does not warn at exactly 2,000 hours", () => {
    expect(validateInputs({ ...valid, hours: "2000" })).toMatchObject({ lowHours: false });
  });

  it("warns under 2,000 hours", () => {
    expect(validateInputs({ ...valid, hours: "1999.5" })).toMatchObject({ lowHours: true });
  });
});
