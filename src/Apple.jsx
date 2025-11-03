import React,{useCallback, useState} from 'react'
import Banana from './Banana'


function Apple() {
        const [apple,setApple]=useState(1)
        const [banana,setBanana]=useState(1)
        // const addBanana=()=>
        // {
        //     setBanana(banana+1)
        // }
         const addBanana=useCallback(()=>
        {
            setBanana(banana+1)
        },[banana,setBanana]);
          const addApple=()=>
        {
            setApple(apple+1)
        }
  return (
   <>
  <h1>useCallback hooks</h1>
  <Banana banana={banana} addBanana={addBanana}></Banana>
  <h2>Apple Price:{apple}</h2>
   <button onClick={addApple}>Add Apple</button><br></br><br></br>
   </>
  )
}

export default Apple