import React,{useEffect, useState} from 'react'
import axios from 'axios'

function Apidata() {
    const[data,setData]=useState([]);  //multiple object array
    const[pdata,setPdata]=useState([]);
    // useEffect(()=>{
    //     axios.get("https://jsonplaceholder.typicode.com/comments")
    //     .then((response)=>
    //     {
    //              console.log(response)
    //              setData(response.data)
    //     })
    // },[])
    const clickHandler=()=>
    {
        axios.get("https://jsonplaceholder.typicode.com/comments")
            .then((response)=>
            {
                     console.log(response)
                     setData(response.data)
            })
    }
    const getData=()=>
        {
            axios.get("https://jsonplaceholder.typicode.com/posts")
                .then((response)=>
                {
                         console.log(response)
                         setPdata(response.data)
                })
        }
  return (
<>
<h1>Api calling data</h1>
<button className='btn btn-success' onClick={clickHandler}>Get Comment Data</button>&nbsp;&nbsp;
<button className='btn btn-success' onClick={getData}>Get Albums Data</button><br></br><br></br>
<table className='table table-bordered'>
    {
        data.map((e)=>
        {
            return(
                <>
                <tr>
                    <td>{e.postId}</td>
                    <td>{e.name}</td>
                    <td>{e.email}</td>
                    <td>{e.body}</td>
                </tr>
                </>
            )
        })
    }
</table>

<table className='table table-bordered'>
    {
        pdata.map((e)=>
        {
            return(
                <>
                <tr>
                    <td>{e.userId}</td>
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

export default Apidata