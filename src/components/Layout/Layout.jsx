import { useEffect, useState } from 'react';
import {Outlet, Link, NavLink, useNavigate} from 'react-router'
import styles from './Layout.module.css'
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

  const navLinkClass = ({ isActive }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link

  return (
    <>
      <header className={styles.header}>
        <div className={styles.topRow}>
          <Link to="/" className={styles.logo}>News Aggregator+</Link>
          <Toggle toggled={toggled} onClick={handleClick} />
        </div>

        <nav className={styles.nav}>
          <NavLink to="/" end className={navLinkClass}>Hjem</NavLink>
          <NavLink to="/articles" className={navLinkClass}>Artikler</NavLink>
          <NavLink to="/about" className={navLinkClass}>Om os</NavLink>

          {loggedIn ? (
            <>
              <NavLink to="/topicDigests" className={navLinkClass}>Emne resuméer</NavLink>
              <button onClick={logout} className={styles.logoutButton}>Log ud</button>
            </>
          ) : (
            <NavLink to="/login" className={navLinkClass}>Login</NavLink>
          )}
        </nav>
      </header>
      <main>
        <Outlet context={{loggedIn, login, error}}/>
      </main>
      <footer className={styles.footer}>
        <small>Nyheder fra The Guardian</small>
      </footer>
    </>
  );
}

export default Layout;