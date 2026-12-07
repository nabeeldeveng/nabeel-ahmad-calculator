import type { FieldName } from "@/lib/types";
import { FIELD_LABELS } from "@/lib/validate";
import styles from "./calculator.module.css";

type Props = {
  name: FieldName;
  value: string;
  hint: string;
  error?: string;
  onChange: (value: string) => void;
};

export function fieldId(name: FieldName) {
  return `field-${name}`;
}

export default function NumberField({ name, value, hint, error, onChange }: Props) {
  const id = fieldId(name);
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  return (
    <div className={styles.field}>
      <label htmlFor={id}>{FIELD_LABELS[name]}</label>
      <p id={hintId} className={styles.hint}>
        {hint}
      </p>
      <input
        id={id}
        type="text"
        inputMode={name === "hours" ? "decimal" : "numeric"}
        autoComplete="off"
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${hintId} ${errorId}` : hintId}
        onChange={(event) => onChange(event.target.value)}
      />
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
