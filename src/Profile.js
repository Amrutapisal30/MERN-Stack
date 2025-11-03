import React from 'react'
import {Link, Outlet} from "react-router-dom"

function Profile() {
  return (
    <div>
       <h1> Profile component</h1>
       <Link to="userp">UserProfile</Link> &nbsp;&nbsp;
       <Link to="admin">AdminProfile</Link>
       <Outlet></Outlet>
        </div>
        
  )
}

export default Profile