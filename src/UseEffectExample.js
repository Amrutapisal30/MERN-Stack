import React, { useState ,useEffect} from 'react'

function UseEffectExample() {
    const [count,setCount]=useState(0);
    const[num,setNum]=useState(0);
   /* useEffect(()=>   //useefffect called karo ye nahi bola //koi bhi state update ho to useEffect run -it depends on 2nd parameter
    {
        console.log("Use Effect Called")
    })*/
    useEffect(()=>   //useefffect called karo ye nahi bola //koi bhi state update ho to useEffect run -it depends on 2nd parameter
    {
        console.log("Use Effect Called")
    },[count])//count update hone pe chalega
    function incCount()
    {
        setCount(count+1)
    }
    function incNum()
    {
         setNum(num+1)
    }
  return (
<>
<button onClick={incCount}>Increase Count</button>
<button onClick={incNum}>Increase Number</button>
<p>Increase Count- {count}</p>
<p>Increase Number: -{num}</p>
</>  )
}

export default UseEffectExample