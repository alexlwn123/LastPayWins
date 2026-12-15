import { Analytics } from "@vercel/analytics/react";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.farewell}>
        <div className={styles.timer} aria-hidden="true">
          <svg aria-hidden="true" viewBox="0 0 160 160" fill="none">
            <circle
              cx="80"
              cy="80"
              r="76"
              pathLength="60"
              strokeDasharray="0.18 0.82"
              strokeDashoffset="0.09"
              strokeWidth="6"
            />
            <circle
              cx="80"
              cy="80"
              r="74"
              pathLength="12"
              strokeDasharray="0.05 0.95"
              strokeDashoffset="0.025"
              strokeWidth="10"
            />
            <path d="M80 1v12" stroke="currentColor" strokeWidth="3" />
            <path d="M83 33 70 49h8l-2 11 14-17h-9z" fill="currentColor" />
          </svg>
          00:00
        </div>
        <h1>Thanks for playing.</h1>
        <p>
          <strong>We’ve disabled Last Pay Wins.</strong> Running a hot wallet
          with automatic payouts in a post-AI singularity world is terrifying.
        </p>
        <p>Thank you for playing. It was fun while it lasted.</p>
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}
