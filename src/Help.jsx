import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

export default function Help() {
   const {id}=   useParams()
   const navigate=useNavigate()

   const Addtocart=()=>
   {
           navigate("/home")
   }
  return (
    <>
 
    <h1>Help Component</h1>
    <h2>Data :{id}</h2>
    <button onClick={Addtocart}>Add to cart</button>
    </>
  )
}
