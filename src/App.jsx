import { BrowserRouter, Routes, Route } from 'react-router'
import Layout from './components/Layout/Layout'
import Home from './pages/Home'
import Articles from './pages/Articles'
import About from './pages/About'
import LogIn from './pages/Login'
import Register from './pages/Register'
import Digests from './pages/Digests'
import Subscriptions from './pages/Subscriptions'
import RequireAuth from './components/RequireAuth/RequireAuth'
import ArticleDetail from './pages/ArticleDetail'



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />}/> 
          <Route path="/articles" element={<Articles />} /> 
          <Route path="/about" element={<About />}/> 
          <Route path="/login" element={<LogIn />}/>  
          <Route path="/register" element={<Register />}/>
          
          <Route element={<RequireAuth />}>
            <Route path="/digests" element={<Digests />}/>
            <Route path="/subscriptions" element={<Subscriptions />}/>
            <Route path="/articles/:id" element={<ArticleDetail />}/>
          </Route>

        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
