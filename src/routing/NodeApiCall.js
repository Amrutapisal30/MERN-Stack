
import React, { useState,useEffect } from 'react'
import axios from 'axios'
function NodeApiCall() {
    useEffect(()=>
        {
            axios.get("http://localhost:3030/list")
            .then((response)=>
            {
                console.log(response)
   
            })
            //data show on browser
        })
  return (
<>
<h1>Node Api</h1>
</>
  )
}

export default NodeApiCall