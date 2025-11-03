import React,{ useState } from 'react'

const HOC=(WrappedComponent)=>
{
function HOC() {
     const[count,setCount]=useState(0)
        function increment()
        {
            setCount(count+1)
        }
  return (
    
    <div>
      <h3>Hoc component</h3>
      {/* A otherwise B component wrapped */}
      <WrappedComponent count={count} increment={increment}></WrappedComponent> 
{/* write down comman logic at only 1 times 
so write down A and B component comman logic here... */}
    </div>

  )
}
return HOC;
}
export default HOC