import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import AllTask from './AllTask'
import AddTask from './AddTask'

function App() {

  return (
    <>
    <AddTask></AddTask>
    <AllTask></AllTask>
    </>
  )
}

export default App