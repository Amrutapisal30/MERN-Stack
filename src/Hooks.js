import React,{useState} from 'react'

function Hooks() {
    const [txt,setTxt]=useState("Hello");
    const txtHandler=()=>
    {
        setTxt("welcome");
    }
//  function changeData(e)
//  {
//     setTxt(e.target.value)
//  }
  return ( 
  <>
  <h1>{txt}</h1>
  <input type="text" onChange={(e)=>setTxt(e.target.value)} placeholder="Enter Text ...."></input>
  <button onClick={txtHandler}>Submit</button>
  </>
  )
}
export default Hooks