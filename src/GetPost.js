import React, { useEffect, useState } from 'react'
import axios from 'axios'

function GetPost() {
    const [data,setData]=useState({
        id:'',
        username:'',
        email:'',
        phone:''
    })
    //all data ko stor karane ke liye array ka state used--all data get kiya ki info mai stored karna
    const[info,setInfo]=useState([])

    function txtHandler(e)
    {
        setData({...data,[e.target.name]:e.target.value})//all text box data is saved in setdata
    }
    useEffect(()=>
    {
        axios.get("https://jsonplaceholder.typicode.com/users").then((response)=>
        {
           // console.log(response.data)
            setInfo(response.data)
        })
    },[])
    function submitHandler(e)
    {
        e.preventDefault()
        //console.log(data)
        axios.post("https://jsonplaceholder.typicode.com/users",data).then((response)=>
        {
            //console.log(response)---text box ka data console pe show kiya
            //add text box data to setinfo
            setInfo([...info,{...data}])//data-mai text box ka data and info mai new data(get api data)merge
        })
    }
  return (
    <>
    <form onSubmit={submitHandler}>
  <input type="text" name="id" placeholder="Enter id" onChange={txtHandler}></input>
  <input type="text" name="username" placeholder="Enter username" onChange={txtHandler}></input>
  <input type="text"  name="email"  placeholder="Enter email"onChange={txtHandler}></input>
  <input type="text" name="phone"  placeholder="Enter phone"onChange={txtHandler}></input>
  <button type="submit">Submit post</button>
  </form>
  <table>
    {
        info.map((e)=>
        {
            return(<>
            <tr>
                <td>{e.id}</td>
                <td>{e.username}</td>
                <td>{e.email}</td>
                <td>{e.phone}</td>
            </tr>
            </>)
        })
    }
  </table>
  </>
  )
}

export default GetPost