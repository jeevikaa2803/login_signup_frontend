import React from 'react'
import Navbar from './components/Navbar'
import {BrowserRouter,Route,Routes}from'react-router-dom'
import Home from './pages/Home.jsx'
import Signup from './pages/Signup.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import { useState } from 'react'
function App(){
  let [login,setLogin]=useState(false)
  return (
    <div>
      <BrowserRouter>
       <Navbar login={login} setLogin={setLogin} />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Dashboard' element={<Dashboard />} />
         <Route path='/Signup' element={<Signup setLogin={setLogin} />} />
          <Route path='/Login' element={<Login setLogin={setLogin} />} />
      </Routes>
      </BrowserRouter>
     
    </div>
  )
}

export default App
