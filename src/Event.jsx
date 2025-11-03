import React from 'react'
 function Event() {
    function Hello()
    {
        console.log("Hello world")
    }
  return (
   <>
   {/* <button onclick="Hello()">Click Me</button> */}
<button onClick={Hello}>Click Me</button> 
   </>
  )
}

export default Event;
