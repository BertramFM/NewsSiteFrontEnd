import { useState } from "react"
import { Link, useOutletContext } from "react-router";
import styles from './AuthForm.module.css'
import ErrorMessage from '../components/ErrorMessage/ErrorMessage'

const initial_registration = { userName: "", email: "", password: "" };

function Register() {
  const {register} = useOutletContext();
  const [error, setError] = useState(null);
  const [registration, setRegistration] = useState(initial_registration);

  const performRegister = (evt) => {
    evt.preventDefault();
    setError(null);
    register(registration.email, registration.userName, registration.password)
      .catch(err => setError(err.message));
  }
  const onChange = (evt) => {
    setRegistration({ ...registration, [evt.target.id]: evt.target.value })
  }

  return (
    <div className={styles.page}>
      <h1>Opret konto</h1>
      <form onSubmit={performRegister} className={styles.form}>
        <label htmlFor="userName" className={styles.label}>Brugernavn</label>
        <input type="text" id="userName" autoComplete="username" onChange={onChange} value={registration.userName} className={styles.input} required/>

        <label htmlFor="email" className={styles.label}>Email</label>
        <input type="email" id="email" autoComplete="email" onChange={onChange} value={registration.email} className={styles.input} required/>

        <label htmlFor="password" className={styles.label}>Password</label>
        <input type="password" id="password" autoComplete="new-password" onChange={onChange} value={registration.password} className={styles.input} required/>

        <ErrorMessage message={error} compact />
        <button type="submit" className={styles.button}>Opret konto</button>
      </form>
      <p className={styles.switchText}>Har du allerede en konto? <Link to="/login">Log ind</Link></p>
    </div>
  )
}

export default Register
