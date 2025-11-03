import React, { useState } from 'react'

function Calculator() {
    const [txt1,setTxt1]=useState()
    const [txt2,setTxt2]=useState()
    const [result,setResult]=useState()
    const addHandler=()=>
    {
        setResult( parseInt(txt1)+parseInt(txt2))
    }
    const subHandler=()=>
    {
        setResult(parseInt(txt1) -parseInt(txt2))
    }
     const mulHandler=()=>
    {
        setResult(parseInt(txt1) *parseInt(txt2))
    }
     const divHandler=()=>
    {
        setResult(parseInt(txt1) /parseInt(txt2))
    }
//    function get(e)
//    {
//         var n=e.target.name;
//         var  c= e.target.value;
//          console.log(n, c)
//          //setTxt1(txt1)
//    }
  return (
    <>
    <h1>Calculator</h1>
    <input type="text" placeholder='Enter First No'  id="fno" name="fno"
    onChange={(e)=>setTxt1(e.target.value)} ></input><br></br><br></br>

    <input type="text" placeholder='Enter Second No'  id="sno" name="sno"
    onChange={(e)=>setTxt2(e.target.value)}></input><br></br><br></br>

    <button onClick={addHandler}>Addition</button>
    <button onClick={subHandler}>Subtraction</button>
    <button onClick={mulHandler}>Multiplication</button>
    <button onClick={divHandler}>Division</button>
    <h1>{result}</h1>
    </>
  )
}

export default Calculator