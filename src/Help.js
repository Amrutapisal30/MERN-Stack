import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function Help() {
  const {id}=useParams()
  const navigate=useNavigate()
  function btnHandler()
  {
    navigate('/home')
  }
  return (
    <>
    <h1>Help Component:- {id}</h1>
    <input type="button" value="Back to Home" onClick={btnHandler}></input>
    </>
  )
}
export default Help
