import React, { useState } from 'react'
function Calculator() {
     const[txt1,setTxt1]=useState()
     const[txt2,setTxt2]=useState()
     const[result,setResult]=useState(null)
     const addHander=()=>{
           setResult(Number(txt1)+Number(txt2))
     }
     const subHandler=()=>{
            setResult(Number(txt1)-Number(txt2))
     }
     const mulHandler=()=>{
            setResult(Number(txt1)*Number(txt2))
     }
    const divHandler=()=>{
           setResult(Number(txt1)/Number(txt2))
     }
  return (
    <>
    <h1>Simple Calulator</h1>
    <h1>{result}</h1>
    <input type="text" placeholder='Enter First Number'
     onChange={(e)=>setTxt1(e.target.value)}></input><br></br><br></br>
    <input type="text" placeholder='Enter Second Number' 
    onChange={(e)=>setTxt2(e.target.value)}></input><br></br><br></br>
    <button onClick={addHander}>Addition</button>
    <button onClick={subHandler}>Subtraction</button>
    <button onClick={mulHandler}>Multiplication</button>
    <button onClick={divHandler}>Division</button>
    </>
  )
}

export default Calculator