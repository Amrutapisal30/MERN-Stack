import React, { useState } from 'react'
import HOC from './HOC'
function B(props) {
  const{count,increment}=props 
    // const[count,setCount]=useState(0)
    // function increment()
    // {
    //     setCount(count+1)
    // }
  return (
    <div className='app'>
<button onMouseOver={increment}> Mouser over {count} times</button>
    </div>
  )
}

export default HOC(B)