import React, { memo } from 'react'

function C({temfun}) {
    console.log("C component");
  return (
    <>
    <div>C component</div>
    </>
  )
}

export default  memo(C); 
// function component using memo---usememo mai wrap kana 