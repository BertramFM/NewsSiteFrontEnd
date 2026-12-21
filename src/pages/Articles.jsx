import { useState, useEffect } from 'react'
import ArticleList from '../components/ArticleList/ArticleList'
import TopicFilter from '../components/TopicFilter/TopicFilter'
import styles from './Articles.module.css'
import ErrorMessage from '../components/ErrorMessage/ErrorMessage'
import { getAllArticles, getAllTopics } from '../services/apiFetching'

function Articles(){
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [articles, setArticles] = useState([]);
  const [topics, setTopics] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getAllArticles()
    .then(data => {
      if (Array.isArray(data)) { setArticles(data) }
    })
    .catch(error => {
      console.error('Error fetching articles: ', error)
      setError('Kunne ikke hente artikler. Prøv igen senere.')
    })
    .finally(() => setIsLoading(false))

    getAllTopics()
    .then(data => {
      if (Array.isArray(data)) { setTopics(data) }
    })
    .catch(error => console.error('Error fetching topics:', error))
    
  }, [])

  const visibleArticles = selectedTopic === 'all'
    ? articles
    : articles.filter(article => article.topicName === selectedTopic);
  
  
  return (
    <div>
      <h1>Artikler</h1>
      <TopicFilter selectedTopic={selectedTopic} onSelectTopic={setSelectedTopic} topics={topics}/>
      {isLoading && <p role="status" className={styles.message}>Henter artikler…</p>}
      <ErrorMessage message={error} />
      {!isLoading && !error && visibleArticles.length === 0 && (
        <p className={styles.message}>Der er ingen artikler i dette emne endnu.</p>
      )}
      <ArticleList articles={visibleArticles}/>
    </div>
  )
}

export default Articles;