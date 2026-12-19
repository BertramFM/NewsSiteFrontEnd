import { Link } from "react-router";

function Home() {
  return (
    <section>
      <h1>Home</h1>
      <h2>Welcome to the News Site!</h2>

      <p>What would you like to do?</p>

      <Link to="/articles">Kig artikler igennem</Link>
      <br />
      <Link to="/about">Om os</Link>
    </section>
  ) 
}

export default Home;