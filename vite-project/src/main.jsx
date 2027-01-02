// import { StrictMode } from 'react'
 import { createRoot } from 'react-dom/client'
// import './index.css'
import React from 'react'
import App from './App.jsx'
// import Chai from './chaiaur.jsx'
// const ReactElement = {
//     type : 'a' , 
//     props : {
//         href: 'https://www.google.com',
//         target: '_blank' , 
        
//     } , 
//     children: 'Click me to go to Google'
// }
function MyApp(){
    return (
        <>
            <h1>My APP using custom function </h1>
            <h2>Ravi pal </h2>
            {/* <a href="https://www.reddit.com" target="_blank">Click me to go to Reddit</a> */}
            </>
    )
}
const element = "chai aur react"
const anotherElement = (
    <a href = "www.google.com" target = "_blank">Click to go to google</a>
) 
const reactElement = React.createElement(
    'a' , 
    {
        // id : '_myPara' ,
        href : 'https://www.google.com' , 
        target : '_blank' ,
    },
    "Click me to go to Google" , 
    element 

)

createRoot(document.getElementById('root')).render(
  
    reactElement
  
)
// what is hooks 
