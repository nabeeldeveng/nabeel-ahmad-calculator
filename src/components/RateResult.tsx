import { calculateRates, dartWorking, formatNumber, trirWorking } from "@/lib/rates";
import type { ValidInputs } from "@/lib/types";
import styles from "./calculator.module.css";

export default function RateResult({ counts, hours, lowHours }: ValidInputs) {
  const { trir, dart } = calculateRates(counts, hours);

  return (
    <section className={styles.result} aria-labelledby="result-heading">
      <h2 id="result-heading">Your rates</h2>
      <dl className={styles.rates}>
        <div className={styles.rateGroup}>
          <dt>TRIR (total recordable incident rate)</dt>
          <dd className={styles.rate}>{formatNumber(trir, 1)}</dd>
          <dd className={styles.working}>{trirWorking(counts, hours)}</dd>
        </div>
        <div className={styles.rateGroup}>
          <dt>DART (days away, restricted or transferred rate)</dt>
          <dd className={styles.rate}>{formatNumber(dart, 1)}</dd>
          <dd className={styles.working}>{dartWorking(counts, hours)}</dd>
        </div>
      </dl>
      {counts.deaths > 0 && (
        <p className={`${styles.note} ${styles.info}`}>
          This total rate includes deaths (column G), as OSHA does. The BLS calculator leaves deaths out, so its total
          rate will be lower.
        </p>
      )}
      {lowHours && (
        <p className={`${styles.note} ${styles.caution}`}>
          Hours worked are under 2,000, less than one full-time worker for a year, so these rates will look very high.
        </p>
      )}
    </section>
  );
}
