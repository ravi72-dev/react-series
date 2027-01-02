import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

// import './App.css'

function App() {
  // useState(32)
  const  [counter, setCounter] = useState(32)
  // let counter = 32 
  const addValue = () => {
    // counter += 1
    if(counter<20){
    setCounter(counter+1)}
    // console.log("value added" , counter)
  }
  const removeValue = ()=>{
    if(counter > 0){
    setCounter(counter-1)
    }
  }

  return (
    <>
      <h1>Vite + React</h1>
      <h2>Counter Value : {counter}</h2>
      <button onClick={addValue}>Add Value</button>
      <button onClick = {removeValue}>Remove  Value</button>
      <p>footer : {counter}</p>

    </>
  )
}

export default App


