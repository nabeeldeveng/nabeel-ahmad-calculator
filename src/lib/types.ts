export type CaseCounts = {
  deaths: number;
  daysAway: number;
  restricted: number;
  other: number;
};

export type FieldName = keyof CaseCounts | "hours";

export type RawInputs = Record<FieldName, string>;

export type FieldErrors = Partial<Record<FieldName, string>>;

export type ValidInputs = {
  counts: CaseCounts;
  hours: number;
  lowHours: boolean;
};

export type Validation = ({ ok: true } & ValidInputs) | { ok: false; errors: FieldErrors };
