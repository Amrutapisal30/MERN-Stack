import React,{useState,useEffect} from 'react'
import axios from 'axios'

function PostApi() {
    const [data,setData]=useState({
        id:'',
        username:'',
        email:'',
        phone:''
    })
    const [info,setInfo]=useState([])
    useEffect((e)=>{
        axios.get("https://jsonplaceholder.typicode.com/users").then((response)=>
        {
            console.log(response.data)
            setInfo(response.data);
        })
    })
    function txtHandler(e)
    {
        setData({...data,[e.target.name]:e.target.value})

    }
    function submitHandler(e)
    {
        e.preventDefault();
        //console.log(data);
        axios.post("https://jsonplaceholder.typicode.com/users").then((response)=>
        {
            setInfo([...info,{...data}])
        })
    }

  return (
   <>
   <h1>Post Api calling</h1>
   <form onSubmit={submitHandler}>
   <input type="text" name="id" placeholder="Enter id" onChange={txtHandler}></input><br></br><br></br>
   <input type="text" name="username" placeholder="Enter Username" onChange={txtHandler}></input><br></br><br></br>
   <input type="text" name="email" placeholder="Enter email" onChange={txtHandler}></input><br></br><br></br>
   <input type="text" name="phone" placeholder="Enter Phone no" onChange={txtHandler}></input><br></br><br></br>
   <button type="submit">Submit Post </button>
   </form>
   </>
  )
}

export default PostApi