import type { CaseCounts } from "./types";

const BASE_HOURS = 200_000;

export function computeRate(cases: number, hours: number): number {
  // rounding the rate in tenths in one step avoids float misses like 4.35 * 10 = 43.4999
  return Math.round((cases * BASE_HOURS * 10) / hours) / 10;
}

export function calculateRates(counts: CaseCounts, hours: number) {
  const { deaths, daysAway, restricted, other } = counts;
  return {
    trir: computeRate(deaths + daysAway + restricted + other, hours),
    dart: computeRate(daysAway + restricted, hours),
  };
}

export function formatNumber(value: number, decimals: number): string {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function formatHours(hours: number): string {
  return hours.toLocaleString("en-US", { maximumFractionDigits: 10 });
}

function working(parts: number[], hours: number): string {
  const cases = parts.reduce((sum, n) => sum + n, 0);
  const rate = formatNumber(computeRate(cases, hours), 1);
  return `(${parts.map((n) => formatNumber(n, 0)).join(" + ")}) x ${formatNumber(BASE_HOURS, 0)} / ${formatHours(hours)} = ${rate}`;
}

export function trirWorking(counts: CaseCounts, hours: number): string {
  return working([counts.deaths, counts.daysAway, counts.restricted, counts.other], hours);
}

export function dartWorking(counts: CaseCounts, hours: number): string {
  return working([counts.daysAway, counts.restricted], hours);
}
