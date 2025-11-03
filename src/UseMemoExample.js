import { hasFormSubmit } from '@testing-library/user-event/dist/utils'
import React, { useMemo, useState } from 'react'

function UseMemoExample() {
    const [add,setAdd]=useState(0);
    const [sub,setSub]=useState(50);
    // function mutiValue()
    // {
    //     console.log("*******")
    //     return add*10;
    // }

    const Mulval=useMemo(()=>
    {
        console.log("*******")
        return add*10;
    },[add])
    // dependency ---add function pe hoga only
  return (<>
    <h2>UseMemoExample</h2>
    {/* function called automatically when jsx is render--- not called for button clicked
    when we click add --then called multivalue
     when we click sub --then called multivalue function again---unnecessary called every time --application slow performance
     kisi function ka bar bar rerendering stiop kar sakate hai useMemo() se
    */}
    {/* <h2>{mutiValue()}</h2>   */}
    <h2>{Mulval}</h2>
    <h3>{add}</h3>
    <button onClick={()=>setAdd(add+1)}>Addittion</button>
    <h3>{sub}</h3>
    <button onClick={()=>setSub(sub-1)}>Subtraction</button>
    </>
  )
}

export default UseMemoExample
// hooks added in 16 version 
// to improve performance of react application .it is   performance optimization hook.
// performance increase karna-useMemo,useCallback-Lazy Loading ---performance optimization tool
//it depends on code scenerio
// function mul(a,b)
// {
//   return a*b
// }mul(3,5)
// mul(5,8)
// mul(8,9)
// one function called multiple times --- 1st time function called hoga uska result cache memory mai stored hota hasFormSubmit
// jab aap 2nd and 3rd time function called karenge 
// to wo cache mai se result return karega.Reactagain recalling the function

// use function ka execution bar bar na ho uske liye memoziation used karate has
// without using memozation performance decrease hoga