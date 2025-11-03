import React, { Component, useMemo, useState } from 'react'

function MemoComp() {
    const [apple,setApple]=useState(1)
    const [banana,setBanana]=useState(1)

    // const marketPrice=()=>
    // {
    //     console.log("comming to market.....")//apple and banana pe compo render---unwanted
    //     return apple+2;
    // }
 
    const marketPrice=useMemo(()=>
    {
        console.log("comming to market.....")
        return apple+2;
    },[apple])  //Component called whe we click apple
  return (
 <>
 <h1>useMemo example</h1>
 <h2>Apple Price:{apple}</h2>
  <h2>Banana Price:{banana}</h2>
  {/* <h2>Apple Market price:{marketPrice()}</h2> */}
  <h2>Apple Market price:{marketPrice}</h2>

  <button onClick={()=>setApple(apple+1)}>Add Apple</button><br></br><br></br>
   <button onClick={()=>setBanana(banana+1)}>Add Banana</button><br></br><br></br>
 </> 
  )
}

export default MemoComp