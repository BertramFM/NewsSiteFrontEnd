import { useState, useEffect } from 'react'
import { getAllTopics } from '../services/apiFetching'
import { useNavigate } from 'react-router';
import facade from '../services/apiFacade'
import styles from './Subscriptions.module.css'

const FREQUENCY_LABELS = { DAILY: "Daglig", WEEKLY: "Ugentlig" };


function Subscriptions () {
  const [subscriptions, setSubscriptions] = useState([])
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [topics, setTopics] = useState([]);
  const [selectedTopic , setSelectedTopic] = useState("");
  const [frequency, setFrequency] = useState("DAILY");
  const [formError, setFormError] = useState(null)
  const navigate = useNavigate();


  useEffect(() => {
    facade.getMySubscriptions()
    .then(setSubscriptions)
    .catch(error => {
      if (error.status === 401) { navigate("/login"); return}
      console.error("Error fetching user subscriptions", error)
      setError("Kunne ikke hente brugers abonnementer")
    }).finally(() => setIsLoading(false))

    getAllTopics().then(setTopics)
    .catch(error => console.error('Error fetching topics', error))

  }, [navigate])


  const handleSubmit = (evt) => {
    evt.preventDefault();
    setFormError(null);

    if (selectedTopic === "") {
      setFormError("Vælg et emne først");
      return;
    }

    facade.subscribe(selectedTopic, frequency)
    .then(newSubscription => {
      setSubscriptions(prev => [...prev, newSubscription]);
      setSelectedTopic("");
    })
    .catch(error => {
      if (error.status === 401) { navigate("/login"); return}
      setFormError(error.message || "Noget gik galt. Prøv igen senere.")
    });
  }


  const handleUnsubscribe = (topicName) => {
    setError(null);

    facade.unsubscribe(topicName)
    .then(() => {
      setSubscriptions(prev => prev.filter(subscription => subscription.topicName !== topicName));
    })
    .catch(err => {
      if (error.status === 401) { navigate("/login"); return}
      setError(err.message || "Noget gik galt. Prøv igen senere.")
    });
  }


  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>Abonnementer</h1>

      <section className={styles.formSection}>
        <h2>Nyt abonnement</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <label htmlFor="topic" className={styles.label}>Emne</label>
          <select id="topic" className={styles.select} value={selectedTopic} onChange={evt => setSelectedTopic(evt.target.value)}>
            <option value="">Vælg emne</option>
            {topics.map(topic => (
              <option key={topic.id} value={topic.topicName}>
                {topic.topicName}
              </option>
            ))}
          </select>

          <label htmlFor="frequency" className={styles.label}>Frekvens</label>
          <select id="frequency" className={styles.select} value={frequency} onChange={evt => setFrequency(evt.target.value)}>
            <option value="DAILY">Daglig</option>
            <option value="WEEKLY">Ugentlig</option>
          </select>

          {formError && <p role="alert" className={styles.formError}>{formError}</p>}
          <button type="submit" className={styles.button}>Abonnér</button>
        </form>
      </section>

      <section className={styles.listSection}>
        <h2>Dine abonnementer</h2>
        {!isLoading && !error && subscriptions.length === 0 && (
          <p className={styles.message}>Du abonnerer ikke på nogen emner endnu.</p>
        )}

        {isLoading && <p role="status" className={styles.message}>Henter abonnementer…</p>}
        {error && <p role="alert" className={`${styles.message} ${styles.error}`}>{error}</p>}

        <ul className={styles.list}>
          {subscriptions.map(subscription => (
            <li key={subscription.id} className={styles.item}>
              <div>
                <span className={styles.topic}>{subscription.topicName}</span>
                <span className={styles.frequency}>{FREQUENCY_LABELS[subscription.frequency] ?? subscription.frequency}</span>
              </div>
              <button type="button" className={styles.removeButton} onClick={() => handleUnsubscribe(subscription.topicName)}>Afmeld</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default Subscriptions