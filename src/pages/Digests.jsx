import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import facade from "../services/apiFacade"
import DigestCard from "../components/DigestCard/DigestCard"
import TopicFilter from "../components/TopicFilter/TopicFilter"
import styles from "./Digests.module.css"
import ErrorMessage from '../components/ErrorMessage/ErrorMessage'

function TopicDigests(){
  const [digests, setDigest] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState("all");
  const navigate = useNavigate()

  useEffect(() => {
    facade.getMyDigests()
    .then(setDigest)
    .catch(error => {
      if (error.status === 401) { navigate("/login"); return}
      console.error("Error fetching users topic digests", error)
      setError("Kunne ikke hente brugers emne resuméer")
    }).finally(() => setIsLoading(false))

  }, [navigate])

  const topics = digests.map(digest => ({ topicName: digest.topicName }))

  const visibleDigests = selectedTopic === "all"
    ? digests
    : digests.filter(digest => digest.topicName === selectedTopic)


  return (
    <div className={styles.page}>
      <h1>Emne resuméer</h1>
      {digests.length > 0 && (
        <TopicFilter selectedTopic={selectedTopic} onSelectTopic={setSelectedTopic} topics={topics}/>
      )}

      {isLoading && <p role="status" className={styles.message}>Henter resuméer…</p>}
      <ErrorMessage message={error} />
      {!isLoading && !error && digests.length === 0 && (
        <p className={styles.message}>Du har ingen resuméer endnu. De bliver lavet løbende for de emner, du abonnerer på.</p>
      )}

      <ul className={styles.list}>
        {visibleDigests.map(digest => (
          <li key={digest.id}>
            <DigestCard
              topicName={digest.topicName}
              frequency={digest.frequency}
              periodStart={digest.periodStart}
              periodEnd={digest.periodEnd}
              digestText={digest.digestText}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TopicDigests
