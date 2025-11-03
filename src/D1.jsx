import React, { useContext } from 'react'
import {data,data1} from './App'

export default function D1() {
    const uname=useContext(data)
    const uage=useContext(data1)
  return (
    <div>
        <h1>Id is :  {uname.id} City is:{uname.city} and Age is :{uage}</h1>
    </div>
  )
}
