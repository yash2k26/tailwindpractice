import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './index.css'
import Hero from './Component/Hero'
import Keyboard from './Component/Keyboard'


function App() {
  const [count, setCount] = useState(0)

  return (
    // <div className='h-screen bg-neutral-900 flex justify-center '>
    //   <Hero/>
    // </div>
    <div>
      <Keyboard/>
    </div>
  )
}

export default App
