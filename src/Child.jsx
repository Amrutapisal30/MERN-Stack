import React from 'react'

function Child({u}) {
  return (
  <>
  <h2>User List</h2>
  <ul>
    {u.map((e)=>(
        <li >
            {e.id} {e.name}  {e.age}
        </li>
    ))}
  </ul>
 
  </>
  )
}
export default Child;
