import React, { useState } from 'react'

export default function Changechr() {
    const [txt,setTxt]=useState(true)  //const txt="Hello world"
  function ChangeTXT()
    {
       setTxt(!txt)
    } 
 

  return (
    <div>
        <h1>{txt?"Hello world" : "Good Evening"}</h1>
        <button onClick={ChangeTXT}>Click</button>
 
    </div>
  )
}
