import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Card from './component/card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className = 'bg-red-400 text-black p-4 rounded-xl align-items center justify-content center' >TailwindTest</h1>
      <Card userName = "chai aur ravi pal" price = "1000" img = "https://images.unsplash.com/photo-1798248460764-2a679175dbd2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"/>
      <Card  price = "2000" img ="https://images.unsplash.com/photo-1798076551453-5a85304207bc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
      
    </>
  )
}

export default App
