import RateCalculator from "@/components/RateCalculator";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <h1>OSHA Injury Rate Calculator</h1>
      <p className={styles.intro}>Enter one year of numbers from your OSHA Form 300A to get your TRIR and DART rates.</p>
      <RateCalculator />
    </main>
  );
}
