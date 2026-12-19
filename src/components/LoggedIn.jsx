import { useState, useEffect } from 'react'
import facade from '../apiFacade'

function LoggedIn( { loggedIn }) {
  const [dataFromServer, setDataFromServer] = useState("Loading...")

  useEffect(() => {
  facade.fetchData()
    .then(data => setDataFromServer(JSON.stringify(data)))
    .catch(err => setDataFromServer("Kunne ikke hente data: " + err.status))
  }, [])

  return (
    <div>
      <h2>Data Received from server</h2>
      <h3>{dataFromServer}</h3>
    </div>
  )
}
export default LoggedIn