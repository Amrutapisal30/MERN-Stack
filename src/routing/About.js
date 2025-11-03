import React from 'react'
import { useNavigate } from 'react-router-dom'

function About() {
    const navigate=useNavigate()
    function fun()
    {
        navigate('/blog')
    }
  return (
    <>
        <div>About Component</div>
        <input  type="button"  class="btn btn-primary" value="Load Blog component" onClick={fun}></input>
        </>
  )
}

export default About