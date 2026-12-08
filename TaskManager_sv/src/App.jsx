import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import AllTask from './AllTask'
import AddTask from './AddTask'
import Usertesting from './Usertesting'
import { Routes, Route } from 'react-router-dom'
import Verify from './Verify'
import Reg from './Reg'

function App() {

  return (
    <>
    <Routes>
                <Route path="/" element={<Reg />} />

                <Route
                    path="/verify/:id"
                    element={<Verify />}
                />
            </Routes>
  
    </>
  )
}

export default App