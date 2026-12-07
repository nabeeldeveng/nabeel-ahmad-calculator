"use client";

import { useState, type FormEvent } from "react";
import type { FieldErrors, FieldName, RawInputs, ValidInputs } from "@/lib/types";
import { FIELD_NAMES, validateInputs } from "@/lib/validate";
import NumberField, { fieldId } from "./NumberField";
import RateResult from "./RateResult";
import styles from "./calculator.module.css";

const EMPTY_INPUTS: RawInputs = { deaths: "", daysAway: "", restricted: "", other: "", hours: "" };

const HINTS: Record<FieldName, string> = {
  deaths: "Form 300A, column G.",
  daysAway: "Form 300A, column H.",
  restricted: "Form 300A, column I.",
  other: "Form 300A, column J.",
  hours: "Total hours worked by all employees in the year. No commas, decimals allowed.",
};

const CASE_FIELDS: FieldName[] = ["deaths", "daysAway", "restricted", "other"];

export default function RateCalculator() {
  const [inputs, setInputs] = useState<RawInputs>(EMPTY_INPUTS);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [result, setResult] = useState<ValidInputs | null>(null);

  const errorCount = Object.keys(errors).length;

  function handleChange(name: FieldName, value: string) {
    setInputs((current) => ({ ...current, [name]: value }));
    setErrors({});
    setResult(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateInputs(inputs);

    if (validation.ok) {
      setErrors({});
      setResult(validation);
      return;
    }

    setErrors(validation.errors);
    setResult(null);
    const firstInvalid = FIELD_NAMES.find((name) => validation.errors[name]);
    if (firstInvalid) document.getElementById(fieldId(firstInvalid))?.focus();
  }

  function field(name: FieldName) {
    return (
      <NumberField
        key={name}
        name={name}
        value={inputs[name]}
        hint={HINTS[name]}
        error={errors[name]}
        onChange={(value) => handleChange(name, value)}
      />
    );
  }

  return (
    <>
      <form className={styles.form} noValidate onSubmit={handleSubmit}>
        {errorCount > 0 && (
          <p role="alert" className={styles.summary}>
            Please fix {errorCount} {errorCount === 1 ? "error" : "errors"} below.
          </p>
        )}
        <fieldset>
          <legend>Cases from Form 300A (whole numbers)</legend>
          <div className={styles.caseGrid}>{CASE_FIELDS.map(field)}</div>
        </fieldset>
        <div className={styles.hours}>{field("hours")}</div>
        <button type="submit">Calculate</button>
      </form>
      <div aria-live="polite">{result && <RateResult counts={result.counts} hours={result.hours} lowHours={result.lowHours} />}</div>
    </>
  );
}
