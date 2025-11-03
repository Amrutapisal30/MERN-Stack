import React from 'react'
import {Link} from "react-router-dom"

function User() {
    const userInfo=[
        {
           userId:"123",
           userName:"John",
           role:"Admin",
           city:"Pune"
        },
        {
            userId:"456",
            userName:"Blake",
            role:"Account",
            city:"Mumbai"
        },
        {
            userId:"987",
            userName:"Martin",
            role:"Developer",
            city:"Delhi"
        },
        {
            userId:"124",
            userName:"Amruta",
            role:"Hr",
            city:"Pune"
         },
    ]
  return (
   <table className='table table-bordered  w-50 p-3 bg-info text-white' align='center'>
    <tr>
        <th>UserId</th>
        <th>UserName</th>
        <th>Role</th>
        <th>City</th>
    </tr>
    {
        userInfo.map((e)=>
        {
            return(<>
            <tr>
                <td>{e.userId}</td>
                <td>{e.userName}</td>
                <td>{e.role}</td>
                <td>{e.city}</td>
                <td> <Link to={`/userdata/${e.userId}`}>OPEN</Link></td>
            </tr>
            </>)
        })
    }
   </table>
  )
}
export default User
