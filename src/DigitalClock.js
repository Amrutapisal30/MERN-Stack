import React, { useState } from 'react'

function DigitalClock() {
    let t=new Date().toLocaleTimeString()
    let d=new Date().toLocaleDateString()
    const [time,setTime]=useState(t)
    const [date,setDate]=useState(d)
    function updateTime()
    {
        t=new Date().toLocaleTimeString();
        setTime(t)
    }
    setInterval(updateTime,1000)

  return (
    <>
      <h1>DigitalClock</h1>
    <div style={{border:'2px solid black',margin:'auto',width:'500px',height:'300px'}}>
  
        <h1>Current Date:{date}</h1> <br></br>
        <h1> Current Time:  {time} </h1>
    </div>
     </>
  )
}
export default DigitalClock