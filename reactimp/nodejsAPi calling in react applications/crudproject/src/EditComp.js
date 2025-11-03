import React,{useEffect, useState} from 'react'
import axios from 'axios';
import { useNavigate ,useParams} from 'react-router-dom';
function EditComp() {
   
    const apiUrl="http://localhost:5000/list";
    const {id}=useParams()
   
    const [txt,setTxt]=useState({
        fname:'',
        lname:'',
    })
  
    const fetchPosts=async()=>
        {
            const res=await axios.get(`${apiUrl}/${id}`);//http://localhost:3000/update/66b249328ec4cba3e24245b9
            setTxt(res.data);
        }
        useEffect(()=>
            {
                fetchPosts()
            },[])
    const navigate=useNavigate();

const  updateHandler=async(e)=>
    {
e.preventDefault();
await axios.put(`${apiUrl}/${id}`,txt)
 return navigate('/')
    }
 
    function txtHandler(e)
    {
        var name=e.target.name;
        var value=e.target.value;
        setTxt({...txt,[name]:value})
        //console.log(name);
        //console.log(value);
    }

  return (
   <>
   <div className="container w-25">
   <form onSubmit={updateHandler}>
    <input type="text"  value={txt.fname} name="fname" onChange={txtHandler} placeholder="Enter First Name" className='mb-3'></input><br></br>
    <input type="text"  value={txt.lname}name="lname" onChange={txtHandler} placeholder="Enter Last Name" className='mb-3'></input><br></br>
    {/* <input type="text"   value={txt.email} name="email" onChange={txtHandler} placeholder="Enter Email" className='mb-3'></input><br></br>
    <input type="text"   value={txt.password} name="password" onChange={txtHandler} placeholder="Enter Password" className='mb-3'></input><br></br> */}
    <input type="submit" value="Update Student" className="btn btn-success" ></input>
   </form>
   </div>
   </>
  )
}

export default EditComp