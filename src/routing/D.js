import React, { useContext } from 'react'

export default function D() {
  const name=useContext(data)
  const age=useContext(data1)

    return (
  <>
  <div>D component</div>
  <h1>Hello,{name} and age:- {age}</h1>
  </>
  )
}
