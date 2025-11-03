import React, { useState ,useRef} from 'react'
function UseRefComp() {
    const refElement=useRef();
    const [txt,setTxt]=useState();
    function handleStyle()
    {
        refElement.current.style.color='red';
        refElement.current.style.backgroundColor="yellow";
        refElement.current.style.fontFamily='monspace'
    }
    function resetHandler()
    {
        setTxt("")
    }
  return (
    <>
  <input type="text" ref={refElement} onChange={(e)=>setTxt(e.target.value)}></input><br></br><br></br>
    <button onClick={handleStyle}>Change style of text</button>
    <input type="reset" onClick={resetHandler}></input>
    </>
  )
}

export default UseRefComp
//useREF-dom manipulation   -dom