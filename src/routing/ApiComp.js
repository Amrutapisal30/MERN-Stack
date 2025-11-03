import React, { useState,useEffect } from 'react'
import axios from 'axios'
function ApiComp() {
    const [post,setPost]=useState([])
    useEffect(()=>
    {//get api url 
        axios.get("https://jsonplaceholder.typicode.com/posts").
        then((response)=>
        {
            console.log(response)
            setPost(response.data)//array of 100 objects in console-data show
        })
        //data show on browser

    })
  return (
    <>
   <h2>Api Example</h2>
   {
    post.map((e)=>{
        return(<>
        <div style={{width:'300px',border:'2px solid black'}}>
            <p>{e.id}</p>
            <p>{e.title}</p>
            <p>{e.body}</p>
        </div>
        </>)
    })
   }
</>
    )
}

export default ApiComp