import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './components/login'
import Signup from './components/Signup'
import { AppBar, Toolbar } from '@mui/material'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Statebasic from './components/Statebasic'
import Name from './components/Name'
import Api from './components/Api'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1>WELCOME MY GURLS!!!</h1>

     <Navbar/>
     <Routes>
     <Route path='/' element={<Login/>}/>
     <Route path='/s' element={<Signup/>}/>
     <Route path='/state' element={<Statebasic/>}/>
     <Route path='/name' element={<Name/>}/>
     <Route path='/api' element={<Api/>}/>
     </Routes>

    </>
    
  )
}


export default App
