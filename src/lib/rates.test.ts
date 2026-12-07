import { describe, expect, it } from "vitest";
import {
  calculateRates,
  computeRate,
  dartWorking,
  formatNumber,
  trirWorking,
} from "./rates";

const year = { deaths: 0, daysAway: 2, restricted: 1, other: 2 };
const noCases = { deaths: 0, daysAway: 0, restricted: 0, other: 0 };

describe("calculateRates", () => {
  it("calculates TRIR and DART for a normal year", () => {
    expect(calculateRates(year, 200000)).toEqual({ trir: 5, dart: 3 });
  });

  it("gives zero rates when there are no cases", () => {
    expect(calculateRates(noCases, 200000)).toEqual({ trir: 0, dart: 0 });
  });

  it("counts deaths in TRIR but not in DART", () => {
    expect(calculateRates({ ...noCases, deaths: 1 }, 200000)).toEqual({ trir: 1, dart: 0 });
  });

  it("works with decimal hours", () => {
    expect(calculateRates(year, 200000.5)).toEqual({ trir: 5, dart: 3 });
  });
});

describe("computeRate rounding", () => {
  it("rounds half up to 1 decimal", () => {
    expect(computeRate(1, 800000)).toBe(0.3);
    expect(computeRate(23, 4000000)).toBe(1.2);
    expect(computeRate(87, 4000000)).toBe(4.4);
  });

  it("rounds a tiny rate down to zero", () => {
    expect(computeRate(1, 80000000)).toBe(0);
  });
});

describe("formatNumber", () => {
  it("always shows the requested decimals", () => {
    expect(formatNumber(5, 1)).toBe("5.0");
  });

  it("adds thousands separators", () => {
    expect(formatNumber(66666.7, 1)).toBe("66,666.7");
  });

  it("gives an exact rate for the largest allowed inputs", () => {
    const max = { deaths: 1000000, daysAway: 1000000, restricted: 1000000, other: 1000000 };
    const { trir, dart } = calculateRates(max, 1);
    expect(formatNumber(trir, 1)).toBe("800,000,000,000.0");
    expect(formatNumber(dart, 1)).toBe("400,000,000,000.0");
  });
});

describe("working", () => {
  it("shows the TRIR working", () => {
    expect(trirWorking(year, 200000)).toBe("(0 + 2 + 1 + 2) x 200,000 / 200,000 = 5.0");
  });

  it("shows the DART working", () => {
    expect(dartWorking(year, 200000)).toBe("(2 + 1) x 200,000 / 200,000 = 3.0");
  });

  it("adds commas to large case counts", () => {
    expect(dartWorking({ ...year, daysAway: 1000000, restricted: 2500 }, 200000)).toBe(
      "(1,000,000 + 2,500) x 200,000 / 200,000 = 1,002,500.0",
    );
  });

  it("keeps decimal hours as entered", () => {
    expect(dartWorking(year, 200000.5)).toBe("(2 + 1) x 200,000 / 200,000.5 = 3.0");
  });
});
