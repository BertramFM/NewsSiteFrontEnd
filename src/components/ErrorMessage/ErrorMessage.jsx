import styles from './ErrorMessage.module.css'

function ErrorMessage({ message, compact = false }) {
  if (!message) return null

  return (
    <p role="alert" className={`${styles.box} ${compact ? styles.compact : styles.block}`}>
      {message}
    </p>
  )
}

export default ErrorMessage
