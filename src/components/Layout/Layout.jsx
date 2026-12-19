import { useEffect, useState } from 'react';
import {Outlet, Link, useNavigate} from 'react-router'
import facade from '../../services/apiFacade';
import Toggle from '../NightDayMode/NightDayMode';
  
function Layout (){
  const [loggedIn, setLoggedIn] = useState(facade.loggedIn)
  const [error, setError] = useState(null)
  const handleClick = () => { setToggled((s) => !s)}
  const navigate = useNavigate()

  const getInitialTheme = () => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  };
  const [toggled, setToggled] = useState(getInitialTheme);


  useEffect(() => {
    const theme = toggled ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [toggled]);


  const login = (email, pass) => {
    setError(null)
    facade.login(email, pass)
    .then(() => {
      setLoggedIn(true)
      navigate("/")
    })
    .catch(error => {
      if (error.status === 401 || error.status === 403) {
        setError("Forkert Email eller password")
      } else {
        setError("Kunne ikke få forbindelse til server")
      }
    })
  }

  const logout = () => {
    facade.logout()
    setLoggedIn(false)
    setError(null)
    navigate("/")
   }

  return (
    <>
      <header>
        <div>
          <div>brug til logo</div>
        </div>

        <Toggle toggled={toggled} onClick={handleClick} />

        <nav>
          <h1>Hej</h1>
          <Link to="/">Hjem</Link>
          <Link to="/articles">Artikler</Link>
          <br />
          <Link to="/about">Om Os</Link>

          {loggedIn ? (
            <>
              <Link to="/topicDigests">Emne resuméer</Link>
              <button onClick={logout}>Log ud</button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}

          <Link to="/login">Login</Link>
          <p>-----------</p>
        </nav>
      </header>
      <main>
        <Outlet context={{loggedIn, login, error}}/>
      </main>
      <footer>
      </footer>
    </>
  );
}

export default Layout;