import { Navigate, Outlet, useOutletContext } from "react-router";
import facade from "../../services/apiFacade";

function RequireAuth(){
  const context = useOutletContext();
  
  if (!facade.loggedIn()) {
    return <Navigate to="/login" replace />
  }

  return <Outlet context={context} />
}

export default RequireAuth