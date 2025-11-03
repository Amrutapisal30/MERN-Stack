import axios from 'axios'
import React ,{useEffect,useState}from 'react'
import  {Link} from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
function Appcomp() {
    const navigate=useNavigate();
 //var api="localhost:5000/delete";
 const apiUrl="http://localhost:5000"
 const [post,setPost]=useState([])
 /* useEffect(()=>
{
     // axios.get("http://localhost:8000/api/getall").then((response)=>
    axios.get("http://localhost:5000/list").then((response)=>
    {
        console.log(response);
        setPost(response.data);
    })
})*/

const fetchPosts=async()=>
{
    const res=await axios.get(`${apiUrl}/list`);
    setPost(res.data);
}
useEffect(()=>
{
    fetchPosts();
},[]);
const  handleDelete=async(stud)=>
    {
           setPost(post.filter((p)=>p._id!==stud._id))  //e all records-  stud-martin 
           await axios.delete(`${apiUrl}/delete/${stud._id}`)//http://localhost:4000/delete/66afb64aca7e1d8325f06adc  --id passed
    }
const handleUpdate=async(stud)=>
{
  navigate(`/update/${stud._id}`);
}
  return (  
    <> 
    <h1>This is App component</h1>
        <table className="table table-bordered p-3"style={{width:'400px'}}>
            <tr>
            <th>Fname</th>
            <th>Lname</th>
            <th>Email</th>
            <th>Password</th>
            <th colSpan={2}>Action</th>
            </tr>
            {
                post.map((e)=>{
                    return(
                        <>
                        <tr>
                           <td>{e.fname}</td>
                           <td> {e.lname}</td> 
                            <td>   {e.email}</td>
                            <td>{e.password}</td> 
                <td><button onClick={()=>handleUpdate(e)} className='btn btn-danger'>Edit</button></td>

                <td><button onClick={()=>handleDelete(e)} className='btn btn-danger'>Delete</button></td>
                       </tr>
                        </>
                    )
                })            
            }
        </table>
   <a><Link to="/add">Add New Student</Link></a>
    </>
  )
}

export default Appcomp