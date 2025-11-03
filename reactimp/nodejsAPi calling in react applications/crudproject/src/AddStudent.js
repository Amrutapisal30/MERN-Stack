import React,{useState} from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
function AddStudent() {
    const [txt,setTxt]=useState({
        fname:'',
        lname:'',
        email:'',
        password:''
    
    })
    const navigate=useNavigate();
    function submitHandler(e)
    {
   e.preventDefault();
   console.log(txt);
   setTxt(txt);
   axios.post("http://localhost:5000/create",txt);
navigate('/')
    }
    function txtHandler(e)
    {
        var name=e.target.name;
        var value=e.target.value;
        setTxt({...txt,[name]:value})
        console.log(name);
        console.log(value);
    }
  return (
   <>
   <div className="container w-25">
   <form onSubmit={submitHandler}>
    <input type="text" name="fname" onChange={txtHandler} placeholder="Enter First Name" className='mb-3'></input><br></br>
    <input type="text" name="lname" onChange={txtHandler} placeholder="Enter Last Name" className='mb-3'></input><br></br>
    <input type="text" name="email" onChange={txtHandler} placeholder="Enter Email" className='mb-3'></input><br></br>
    <input type="text" name="password" onChange={txtHandler} placeholder="Enter Password" className='mb-3'></input><br></br>
    <input type="submit" value="Add New Student" className="btn btn-success"></input>
   </form>
   </div>
   </>
  )
}

export default AddStudent
