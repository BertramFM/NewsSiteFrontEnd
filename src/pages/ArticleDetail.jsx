import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router";
import facade from "../services/apiFacade";
import styles from "./ArticleDetail.module.css"
import ErrorMessage from '../components/ErrorMessage/ErrorMessage'


function ArticleDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [article, setArticle] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    facade.getArticle(id)
    .then(setArticle)
    .catch(error => {
      if (error.status === 401) { navigate("/login"); return}
      if (error.status === 404) { setError("Artiklen findes ikke")}
      else { setError("Kunne ikke hente artiklen")}
      
    }).finally(() => setIsLoading(false))

  }, [id, navigate])


  if (isLoading) {
    return <p role="status" className={styles.message}>Henter artikel…</p>
  }

  if (error) {
    return (
      <div className={styles.page}>
        <ErrorMessage message={error} />
        <Link to="/articles" className={styles.back}>← Tilbage til artikler</Link>
      </div>
    )
  }

  const publishedDate = new Date(article.publishedAt + "Z")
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
    <article className={styles.page}>
      <Link to="/articles" className={styles.back}>← Tilbage til artikler</Link>

      <span className={styles.topic}>{article.topicName}</span>
      <h1 className={styles.title}>{article.title}</h1>
      <small className={styles.meta}>
        {article.sourceName} · {formatDate} kl. {time}
      </small>

      {article.aiSummary && (
        <section className={styles.summary}>
          <h2>AI-resumé</h2>
          <p>{article.aiSummary}</p>
          {article.sentimentScore !== null && (
            <small className={styles.meta}>Sentiment: {article.sentimentScore.toFixed(2)}</small>
          )}
        </section>
      )}

      <p className={styles.text}>{article.fullText}</p>

      <a href={article.sourceUrl} target="_blank" rel="noopener noreferrer">Læs på The Guardian</a>
    </article>
  );
}

export default ArticleDetail