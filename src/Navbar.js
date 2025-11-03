import React, { useState } from 'react'
import {Link,useNavigate} from 'react-router-dom'

function Navbar() {
  const [txt,setTxt]=useState()
  const navigate=useNavigate()

  const handleClick=()=>
  {
      navigate(`/user/${txt}`)
  }
  return (
    <>
   
    <nav class="navbar navbar-expand-lg navbar-light bg-dark">
  <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarTogglerDemo01" aria-controls="navbarTogglerDemo01" aria-expanded="false" aria-label="Toggle navigation">
    <span class="navbar-toggler-icon"></span>
  </button>
  <div class="collapse navbar-collapse" id="navbarTogglerDemo01">
    <a class="navbar-brand" href="#">Hidden brand</a>
    <ul class="navbar-nav mr-auto mt-2 mt-lg-0">
     
      <li class="nav-item">
        <a class="nav-link text-white" href="#"><Link to="/home">Home</Link></a>
      </li>
      <li class="nav-item">
        <a class="nav-link text-white" href="#"><Link to="/about">About</Link></a>
      </li>
      <li class="nav-item">
        <a class="nav-link text-white" href="#"><Link to="/contact">Contact</Link></a>
      </li>
      <li class="nav-item">
        <a class="nav-link text-white" href="#"><Link to="/user">User</Link></a>
      </li>

    
    </ul>
    <form class="d-flex">
      <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search" onChange={(e)=>setTxt(e.target.value)}/>
      <button class="btn btn-outline-success " type="submit" onClick={handleClick}>Search</button>
    </form>
  </div>
</nav>
    </>
  )
}

export default Navbar