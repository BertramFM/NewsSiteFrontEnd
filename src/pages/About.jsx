import styles from "./About.module.css"

function About() {
  return (
    <div className={styles.page}>
      <h1>Om os</h1>
      <p className={styles.lead}>
        News Aggregator+ er et skoleprojekt, der samler nyheder og gør dem hurtigere at overskue.
      </p>

      <section className={styles.section}>
        <h2>Sådan virker det</h2>
        <ol className={styles.steps}>
          <li>Vi henter løbende nye artikler fra The Guardian og gemmer dem.</li>
          <li>Hver artikel får et kort resumé på engelsk og en sentiment-score fra −1 (negativ) til 1 (positiv).</li>
          <li>For hvert emne laver vi et samlet resumé for en dag eller en uge.</li>
          <li>Du abonnerer på de emner og den frekvens, du vil følge, og finder resuméerne under Emne resuméer.</li>
        </ol>
      </section>

      <section className={styles.section}>
        <h2>Gode at vide</h2>
        <ul className={styles.notes}>
          <li>Resuméer og sentiment er lavet af en AI (Google Gemini) og kan indeholde fejl. Læs den fulde artikel, hvis det er vigtigt.</li>
          <li>Der sendes aldrig brugerdata til AI'en, kun artiklernes tekst.</li>
          <li>Du kan læse artikler uden at logge ind. Den fulde tekst, abonnementer og resuméer kræver en konto.</li>
          <li>Du ser kun resuméer, der er lavet, efter du begyndte at abonnere.</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Bygget med</h2>
        <p>
          React og Vite i frontenden. Java, Javalin og PostgreSQL i backenden.
          Nyhederne kommer fra The Guardian.
        </p>
      </section>
    </div>
  );
}

export default About;
