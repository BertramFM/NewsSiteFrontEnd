import styles from './ArticleCard.module.css'

function ArticleCard({title, snippet, topicName, publishedAt}){
  const publishedDate = new Date(publishedAt + "Z")
  const formatDate = publishedDate.toLocaleDateString("da-DK", {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  const time = publishedDate.toLocaleTimeString("da-DK", {
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <article className={styles.card}>
      <span className={styles.topic}>{topicName}</span>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.snippet}>{snippet}</p>
      <small className={styles.meta}>{formatDate} kl. {time}</small>
    </article>
  );
}

export default ArticleCard
