import React, { useState ,useEffect} from 'react'
import axios from 'axios'

function PutApiExample() {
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
    useEffect(()=>
    {
        axios.get("https://jsonplaceholder.typicode.com/users").then((response)=>
        {
            console.log(response.data);
        })
    })
 
    function updateHandler(e)
    {    
        e.preventDefault();                                                //{id}
       axios.put("https://jsonplaceholder.typicode.com/users/1",data).then((response)=>{
        console.log(response.data)  //respone shows  change kiya huva data show
       })
    }
   
    function deleteHandler(e)
    {    
        e.preventDefault();                                                //{id}
       axios.delete("https://jsonplaceholder.typicode.com/users/1",data).then((response)=>{
        console.log("record deleted")  //respone shows  change kiya huva data show
       })
    }

  return (
  <>
  <h1>PutDelete Method</h1>
  <form >
  <input type="text" name="id" onChange={txtHandler}></input>
  <input type="text" name="username" onChange={txtHandler}></input>
  <input type="text"  name="email" onChange={txtHandler}></input>
  <input type="text" name="phone" onChange={txtHandler}></input>
  <button type="submit" className='btn btn-success' onClick={updateHandler}>Update User</button>
  <button type="submit" className='btn btn-success' onClick={deleteHandler}>DeleteUser</button>
  </form>
  </>
  )
}

export default PutApiExample