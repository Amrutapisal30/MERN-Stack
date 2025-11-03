import React, { useState,useCallback } from 'react';

import C from './C';

function UseCallbackExample() {
    const [add,setAdd]=useState(0);
    const [sub,setSub]=useState(50);
   const temfun= useCallback(function fun()
    {
            //
    },[sub])
  return (
 <>
 <h1>UseCallbackExample</h1>
 {/* C component render every time when jsx is render */}


    <h3>{add}</h3>
    {/* <C></C>  */}
    <C data={temfun}></C>
    {/* only one time render */}
    <button onClick={()=>setAdd(add+1)}>Addittion</button>
    <h3>{sub}</h3>
    <button onClick={()=>setSub(sub-1)}>Subtraction</button>
 </>
  )
}

export default UseCallbackExample