import styles from './DigestCard.module.css'

const FREQUENCY_LABELS = { DAILY: "Daglig", WEEKLY: "Ugentlig" };
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

function formatDate(date) {
  return date.toLocaleDateString("da-DK", {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

function DigestCard({topicName, frequency, periodStart, periodEnd, digestText}) {
  const start = new Date(periodStart + "Z")
  const lastDay = new Date(new Date(periodEnd + "Z").getTime() - ONE_DAY_MS)

  const period = frequency === "WEEKLY"
    ? `${formatDate(start)} – ${formatDate(lastDay)}`
    : formatDate(start)

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <span className={styles.topic}>{topicName}</span>
        <span className={styles.frequency}>{FREQUENCY_LABELS[frequency] ?? frequency}</span>
      </div>
      <small className={styles.period}>{period}</small>
      <p className={styles.text}>{digestText}</p>
    </article>
  )
}

export default DigestCard
