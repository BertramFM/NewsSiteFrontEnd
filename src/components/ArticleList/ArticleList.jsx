import ArticleCard from "../ArticleCard/ArticleCard";
import styles from './ArticleList.module.css'

function ArticleList({articles}){
  return (
    <div className={styles.grid}>
      {articles.map((article) => (
            <ArticleCard key={article.id}
            id={article.id}
            title={article.title}
            snippet={article.snippet}
            topicName={article.topicName}
            publishedAt={article.publishedAt}
            />
      ))}
    </div>
  );
}

export default ArticleList