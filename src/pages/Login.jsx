import { useState } from "react"
import { Link, useOutletContext } from "react-router";
import styles from './AuthForm.module.css'
import ErrorMessage from '../components/ErrorMessage/ErrorMessage'

const initial_credentials = { email: "", password: "" };

function LogIn() {
  const {login} = useOutletContext();
  const [error, setError] = useState(null);
  const [loginCredentials, setLoginCredentials] = useState(initial_credentials);

  const performLogin = (evt) => {
    evt.preventDefault();
    setError(null);
    login(loginCredentials.email, loginCredentials.password)
      .catch(err => setError(err.message));
  }
  const onChange = (evt) => {
    setLoginCredentials({ ...loginCredentials,[evt.target.id]: evt.target.value })
  }

  return (
    <div className={styles.page}>
      <h1>Log ind</h1>
      <form onSubmit={performLogin} className={styles.form}>
        <label htmlFor="email" className={styles.label}>Email</label>
        <input type="email" id="email" autoComplete="email" onChange={onChange} value={loginCredentials.email} className={styles.input} required/>

        <label htmlFor="password" className={styles.label}>Password</label>
        <input type="password" id="password" autoComplete="current-password" onChange={onChange} value={loginCredentials.password} className={styles.input} required/>

        <ErrorMessage message={error} compact />
        <button type="submit" className={styles.button}>Log ind</button>
      </form>
      <p className={styles.switchText}>Har du ingen konto? <Link to="/register">Opret en</Link></p>
    </div>
  )
}

export default LogIn