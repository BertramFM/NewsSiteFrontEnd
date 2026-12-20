const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const LOGIN_ENDPOINT = "/auth/login"
const REGISTER_ENDPOINT = "/auth/register"
const TOKEN_KEY = "jwtToken"
const SUBSCRIPTIONS_ENDPOINT = "/subscriptions"
const DIGESTS_ENDPOINT = "/digests"
const ARTICLES_ENDPOINT = "/articles"

function handleHttpErrors(res) {
  if (res.status === 401) { logout() }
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

const getMySubscriptions = () => {
  const options = makeOptions("GET", true);
  return fetch(BASE_URL + SUBSCRIPTIONS_ENDPOINT, options).then(handleHttpErrors);
};

const subscribe = (topicName, frequency) => {
  const options = makeOptions("POST", true, {topicName, frequency});
  return fetch(BASE_URL + SUBSCRIPTIONS_ENDPOINT, options).then(handleHttpErrors);
};

const unsubscribe = (topicName) => {
  const options = makeOptions("DELETE", true);
  return fetch(BASE_URL + SUBSCRIPTIONS_ENDPOINT + "/" + topicName, options).then(handleHttpErrors);
};

const getMyDigests = () => {
  const options = makeOptions("GET", true);
  return fetch(BASE_URL + DIGESTS_ENDPOINT, options).then(handleHttpErrors);
};

const getArticle = (id) => {
  const options = makeOptions("GET", true);
  return fetch(BASE_URL + ARTICLES_ENDPOINT + "/" + id, options).then(handleHttpErrors);
};

function setToken(token){
  localStorage.setItem("jwtToken", token);
}

function getToken(){
  return localStorage.getItem(TOKEN_KEY);
}

function loggedIn(){
  const token = getToken();
  if (token == null) {
    return false;
  }
  try {
    const base64 = token.split(".")[1].replaceAll("-", "+").replaceAll("_", "/");
    const payload = JSON.parse(atob(base64));
    if (payload.exp * 1000 < Date.now()) {
      logout();
      return false;
    }
    return true;
  } catch {
    logout();
    return false;
  }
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
    getMySubscriptions,
    subscribe,
    unsubscribe,
    getMyDigests,
    getArticle
}

export default facade;