import styles from './ArticleCard.module.css'
import { Link } from 'react-router'

function ArticleCard({title, snippet, topicName, publishedAt, id }){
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
    <Link to={`/articles/${id}`} className={styles.link}>
      <article className={styles.card}>
        <span className={styles.topic}>{topicName}</span>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.snippet}>{snippet}</p>
        <small className={styles.meta}>{formatDate} kl. {time}</small>
      </article>
    </Link>
  );
}

export default ArticleCard
