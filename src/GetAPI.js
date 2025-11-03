import React, { useEffect, useState } from 'react'
import axios from 'axios'

function GetAPI() {
    const [data,setData]=useState([])
    useEffect(()=>
    {
        axios.get("https://jsonplaceholder.typicode.com/posts").then((response)=>
        {
            console.log(response);
            setData(response.data)
        })
    })

  return (
   <>
   <h1>Rest Api calling </h1>
   <table className='table table-borderd' style={{border:'5px solid red'}}>
    {
        data.map((e)=>
        {
            return(
                <>
                <tr>
                    <td>{e.id}</td>
                    <td>{e.title}</td>
                    <td>{e.body}</td>
                </tr>
                </>
            )
        })
    }
   </table>
   </>
  )
}

export default GetAPI