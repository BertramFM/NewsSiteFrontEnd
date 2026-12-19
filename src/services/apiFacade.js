const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const LOGIN_ENDPOINT = "/auth/login"
const REGISTER_ENDPOINT = "/auth/register"
const TOKEN_KEY = "jwtToken"

function handleHttpErrors(res) {
  if (!res.ok) {
    return res.json()
      .catch(() => ({}))
      .then(body => Promise.reject({ status: res.status, message: body.message }))
  }
  return res.json()
}

const login = (email, password) => {
  const options = makeOptions("POST", false, { email, password });
  return fetch(BASE_URL + LOGIN_ENDPOINT, options)
  .then(handleHttpErrors)
  .then(res => { setToken(res.token) });
}

const register = (email, userName, password) => {
  const options = makeOptions("POST", false, { email, userName, password });
  return fetch(BASE_URL + REGISTER_ENDPOINT, options)
  .then(handleHttpErrors)
  .then(res => { setToken(res.token) });
}

const fetchData = () => {
  const options = makeOptions("GET", true);
  return fetch(BASE_URL + "/auth/userprotected", options).then(handleHttpErrors);
};

function setToken(token){
  localStorage.setItem("jwtToken", token);
}

function getToken(){
  return localStorage.getItem(TOKEN_KEY);
}

function loggedIn(){
  return localStorage.getItem(TOKEN_KEY) != null;
}

function logout(){
  localStorage.removeItem(TOKEN_KEY)
}

const makeOptions= (method,addToken,body) =>{
  var opts = {
    method: method,
    headers: {
      "Content-type": "application/json",
      'Accept': 'application/json',
    }
  }
  if (addToken && loggedIn()) {
    opts.headers["Authorization"] = `Bearer ${getToken()}`;
  }
  if (body) {
    opts.body = JSON.stringify(body);
  }
  return opts;
}


const facade = {
    makeOptions,
    setToken,
    getToken,
    loggedIn,
    logout,
    login,
    register,
    fetchData
}

export default facade;