import React, { useEffect, useState } from 'react'
import axios from 'axios'

function GetAPI1() {
    const [data,setData]=useState([])
    const[comment,setComment]=useState([])
    // useEffect(()=>
    // {
    //     axios.get("https://jsonplaceholder.typicode.com/posts").then((response)=>
    //     {
    //         console.log(response);
    //         setData(response.data)
    //     })
    // })
    const getPostes=()=>
    {
        axios.get("https://jsonplaceholder.typicode.com/posts").then((response)=>
            {
                console.log(response);
                setData(response.data)
            })
    }
    const getComment=()=>
    {
        axios.get("https://jsonplaceholder.typicode.com/comments").then((response)=>
            {
                console.log(response);
                setComment(response.data)
            })
        }
  return (
   <><h1>Rest Api calling </h1>
<button className='btn btn-success' onClick={getPostes}>Get Postes</button>&nbsp;&nbsp;
<button className='btn btn-info' onClick={getComment}>Get Comments</button>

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

   <table>
    {
        comment.map((e)=>
        {
            return(<>
            <tr>
                <td>{e.id}</td>
                <td>{e.name}</td>
                <td>{e.email}</td>
                <td>{e.body} </td>
            </tr>
            </>)
        }
        )

    }
   </table>
   </>
  )
}

export default GetAPI1;