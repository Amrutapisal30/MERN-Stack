import React, { useEffect, useState } from 'react'
import axios from 'axios'

 function GetApi1() {
    const [data,setData]=useState([])  //data= 100 object
   useEffect(()=>
    axios.get("https://jsonplaceholder.typicode.com/posts").then((response)=>
    {
       console.log(response);
       setData(response.data)
    })
)
  return (
    <>
   <h1>Rest Api calling</h1>
   <table>
    {
      data.map((e)=>
    {
        return(
            <>
            <tr>
                <td>{e.userId}</td>
                <td>{e.title}</td>
            
            </tr>
            </>
        )
    })  
    }
   </table>
   </>
  )
}
export default GetApi1;