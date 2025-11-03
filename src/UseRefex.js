import React, { useRef } from 'react'

function UseRefex() {
    const refElement=useRef(null)
    const refElement1=useRef(null) 
    function clickHandler()
    {
        console.log(refElement)
        refElement.current.style.color='red'
        refElement.current.style.fontSize='30px'
        refElement.current.style.fontFamily='monospace'
        refElement.current.focus()
        refElement.current.value=""
    }
    function cHandler()
    {
        
        refElement1.current.style.color='white'
        refElement1.current.style.fontSize='30px'
        refElement1.current.style.backgroundColor='blue'
    }

  return (
 <div className='container'>
 <h1>App component</h1>
 <input type="text" ref={refElement}></input><br></br>
 <br></br>
 <input type='button' value="Reset" onClick={clickHandler}></input>
 <p ref={refElement1}>This  is para</p>
 <input type='button' value="Change Style" onClick={cHandler}></input>
 </div>
  )
}

export default UseRefex