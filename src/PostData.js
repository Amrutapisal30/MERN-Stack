import React, { useState } from 'react'
import axios from 'axios'

function PostData() {
    const [data,setData]=useState({
        id:'',
        username:'',
        email:'',
        phone:''
    })
    function txtHandler(e)
    {
        setData({...data,[e.target.name]:e.target.value})
    }
    function submitHandler(e)
    {
        e.preventDefault()
        //console.log(data)
        axios.post("https://jsonplaceholder.typicode.com/users",data).then((response)=>
        {
             console.log(response)//text box ka data console pe show kiya
        })
    }
  return (
  <>
  <form onSubmit={submitHandler}>
  <input type="text" name="id" onChange={txtHandler}></input>
  <input type="text" name="username" onChange={txtHandler}></input>
  <input type="text"  name="email" onChange={txtHandler}></input>
  <input type="text" name="phone" onChange={txtHandler}></input>
  <button type="submit">Submit post</button>
  </form>
  </>
  )
}

export default PostData