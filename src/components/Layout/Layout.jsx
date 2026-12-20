import { useEffect, useState } from 'react';
import {Outlet, Link, NavLink, useNavigate} from 'react-router'
import styles from './Layout.module.css'
import facade from '../../services/apiFacade';
import Toggle from '../NightDayMode/NightDayMode';
  
function Layout (){
  const [loggedIn, setLoggedIn] = useState(facade.loggedIn)
  const handleClick = () => { setToggled((s) => !s)}
  const navigate = useNavigate()
  const isLoggedIn = loggedIn && facade.loggedIn()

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
    return facade.login(email, pass)
    .then(() => {
      setLoggedIn(true)
      navigate("/")
    })
    .catch(error => {
      if (error.status === 401 || error.status === 403) {
        throw new Error("Forkert Email eller password")
      }
      throw new Error("Kunne ikke få forbindelse til server")
    })
  }

  const register = (email, userName, pass) => {
    return facade.register(email, userName, pass)
    .then(() => {
      setLoggedIn(true)
      navigate("/")
    })
    .catch(error => {
      if (error.status === 409) {
        throw new Error(error.message)
      }
      if (error.status === 400 && error.message && error.message !== "Invalid request body") {
        throw new Error(error.message)
      }
      throw new Error("Noget gik galt. Prøv igen senere.")
    })
  }

  const logout = () => {
    facade.logout()
    setLoggedIn(false)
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

          {isLoggedIn ? (
            <>
              <NavLink to="/digests" className={navLinkClass}>Emne resuméer</NavLink>
              <NavLink to="/subscriptions" className={navLinkClass}>Abonnementer</NavLink>
              <button onClick={logout} className={styles.logoutButton}>Log ud</button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={navLinkClass}>Login</NavLink>
              <NavLink to="/register" className={navLinkClass}>Registrer</NavLink>
            </>
          )}
        </nav>
      </header>
      <main>
        <Outlet context={{loggedIn: isLoggedIn, login, register}}/>
      </main>
      <footer className={styles.footer}>
        <small>Nyheder fra The Guardian</small>
      </footer>
    </>
  );
}

export default Layout;