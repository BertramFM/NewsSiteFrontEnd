import { Link, useOutletContext } from "react-router";
import styles from "./Home.module.css"

function Home() {
  const { loggedIn } = useOutletContext()

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>Nyheder, samlet og forkortet</h1>
      <p className={styles.lead}>
        Vi henter artikler fra The Guardian og får dem forkortet med AI.
        Abonnér på de emner, du følger, og få et resumé leveret dagligt eller ugentligt.
      </p>

      <div className={styles.actions}>
        <Link to="/articles" className={styles.primary}>Se artikler</Link>
        {loggedIn ? (
          <Link to="/digests" className={styles.secondary}>Mine resuméer</Link>
        ) : (
          <Link to="/register" className={styles.secondary}>Opret konto</Link>
        )}
      </div>

      <ul className={styles.features}>
        <li className={styles.feature}>
          <h2>Artikler</h2>
          <p>Gennemse artikler fra The Guardian og filtrér på emne.</p>
        </li>
        <li className={styles.feature}>
          <h2>AI-resuméer</h2>
          <p>Hver artikel får et kort resumé og en vurdering af tonen.</p>
        </li>
        <li className={styles.feature}>
          <h2>Dit abonnement</h2>
          <p>Vælg emner og hvor ofte, du vil have et samlet resumé.</p>
        </li>
      </ul>
    </section>
  )
}

export default Home;
