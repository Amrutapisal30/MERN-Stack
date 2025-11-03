import React, { useState } from 'react'
import HOC from './HOC'

function A(props) {
  // Array destructurining
  const{count,increment}=props 
  
    // const[count,setCount]=useState(0)
    // function increment()
    // {
    //     setCount(count+1)
    // }
  return (
    <div className='app'>
<button onClick={increment}> click {count} times</button>
    </div>
  )
}

export default HOC(A)