import { useState } from "react"
import React from 'react'
import {Link,useNavigate} from "react-router-dom"

function Navbar() {
  const [txt,setTxt]=useState()
  const navigate=useNavigate()

  const handleClick=()=>
  {
      navigate(`/user/${txt}`)  
  }

  return (
   <>
   <nav className="navbar navbar-expand-lg bg-dark">
  <div className="container-fluid">
    <a className="navbar-brand" href="#">Navbar</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <a className="nav-link active " aria-current="page" href="#"><Link to="/home">Home</Link></a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#"><Link to="/about">About</Link></a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#"><Link to="/contact">Contact</Link></a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#"><Link to="/user">User</Link></a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#"><Link to="/profile">Profile</Link></a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#"><Link to="/help">Help</Link></a>
        </li>
       
        <li className="nav-item">
          <a className="nav-link" href="#"><Link to="/formv">Form validation</Link></a>
        </li>
      </ul>
      <form className="d-flex" role="search">
      <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search" onChange={(e)=>setTxt(e.target.value)}/>
      <button class="btn btn-outline-success " type="submit" onClick={handleClick}>Search</button>

      </form>
    </div>
  </div>
</nav>
   </>
  )
}

export default Navbar