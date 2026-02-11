import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Login'
import NavBar from './components/NavBar'
import SignUp from './components/SignUp'
import { Route, Routes } from 'react-router-dom'
import Data from './components/Data'
import State from './components/State'
import Coun from './components/Coun'
import Name from './components/Name'
import Car from './components/Car'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <NavBar/>
     
    <Routes>
      <Route path='/login' element={<Login/>}/>
      <Route path='/signup' element={<SignUp/>}/>
      <Route path='/data' element={<Data/>}/>
      <Route path='/state' element={<State/>}/>
      <Route path='/cou' element={<Coun/>}/>
      <Route path='/nam' element={<Name/>}/>
      <Route path='/ca' element={<Car/>}/>
    </Routes>
    
   
   
  
    </>
  )
}

export default App
