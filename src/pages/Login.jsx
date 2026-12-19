import { useState } from "react"
import { useOutletContext } from "react-router";

const initial_credentials = { email: "", password: "" };

function LogIn() {
  const {login, error} = useOutletContext();
  const [loginCredentials, setLoginCredentials] = useState(initial_credentials);

  const performLogin = (evt) => {
    evt.preventDefault();
    login(loginCredentials.email, loginCredentials.password);
  }
  const onChange = (evt) => {
    setLoginCredentials({ ...loginCredentials,[evt.target.id]: evt.target.value })
  }

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={performLogin}>
        <input type="email" placeholder="E-Mail" id="email" onChange={onChange} value={loginCredentials.email} required/>
        <input type="password" placeholder="Password" id="password" onChange={onChange} value={loginCredentials.password} required/>
        {error && <p role="alert">{error}</p>}
        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default LogIn