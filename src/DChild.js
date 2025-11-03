import React,{useContext} from 'react'
import { data,data1 } from './App'

function DChild() {
    const name=useContext(data);
      const age=useContext(data1);
  return (
 
 <><h1>D Child Componente</h1>
 <h1>Hello, {name} and Age- {age}</h1></>
  )
}

export default DChild