import styles from './TopicFilter.module.css'

function TopicFilter({selectedTopic, onSelectTopic, topics}){
  const topicNames = ['all', ...new Set(topics.map(topic => topic.topicName))]

  return(
    <div className={styles.filter}>
      {topicNames.map(topic => (
        <button
        key={topic}
        type="button"
        onClick={() => onSelectTopic(topic)}
        aria-pressed={topic === selectedTopic}
        className={topic === selectedTopic ? `${styles.chip} ${styles.active}` : styles.chip}
        >{topic === 'all' ? 'Alle' : topic.charAt(0).toUpperCase() + topic.slice(1)}</button>
      ))}
    </div>
 )
}

export default TopicFilter
