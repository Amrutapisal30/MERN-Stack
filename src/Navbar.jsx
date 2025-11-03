import React from 'react'
import { useState } from "react"
import {Link,useNavigate} from "react-router-dom"

function Navbar() {
   const [txt,setTxt]=useState()  //txt="Pune"
  const navigate=useNavigate()

  const handleClick=()=>
  {
      navigate(`/user/${txt}`)  //   /user/Pune    /user/:id
  }


  return (
  <>
  <nav className="navbar navbar-expand-lg bg-info">
  <div className="container-fluid">
    <a className="navbar-brand" href="#">Navbar</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="#">
            <Link to="/home">Home</Link>
            </a>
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
          <a className="nav-link" href="#"><Link to="/calculator">Calculator</Link></a>
        </li>
          <li className="nav-item">
          <a className="nav-link" href="#"><Link to="/formv">Form</Link></a>
        </li>
           {/* <li className="nav-item">
          <a className="nav-link" href="#"><Link to="/app1">WeatherApp</Link></a>
        </li> */}
          <li className="nav-item">
          <a className="nav-link" href="#"><Link to="/getapi1">GetAPI</Link></a>
        </li>
          
          
          
          
          
      
        <li className="nav-item">
          <a className="nav-link disabled" aria-disabled="true">Disabled</a>
        </li>
      </ul>
      <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search"
         aria-label="Search" onChange={(e)=>setTxt(e.target.value)}/>

      <button className="btn btn-outline-success " type="submit"
       onClick={handleClick}>Search</button>

      </form>
    </div>
  </div>
</nav>
  </>
  )
}

export default Navbar