import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Home from './pages/Home'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Home/>
    
      {/* <h1 className="text-3xl text-pink-300 font-bold">Hello</h1> */}
    </>
  )
}

export default App
