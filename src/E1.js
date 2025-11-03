import React,{useContext} from 'react'
import { data,data1 } from './App'

function E1() {
    const uname=useContext(data)
    const age=useContext(data1)
  return (
    <div>E1 component
<p>My name is {uname} and Age is :{age}</p>
<p></p>
        
    </div>
  )
}

export default E1