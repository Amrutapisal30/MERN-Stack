import React from 'react'
export default function Empobject() {
    const emp=[
        {id:101,name:'john',salary:45000,dept:'it',city:'pune'},
       {id:102,name:'martin',salary:47000,dept:'comp',city:'pune'},
        {id:103,name:'blake',salary:87000,dept:'entc',city:'mumbai'},
         {id:104,name:'tiger',salary:25000,dept:'it',city:'nagar'},
          {id:105,name:'scoot',salary:47000,dept:'comp',city:'nashik'},
    ] 
  return (
    <>
    <ul>
    {
        emp.map((e)=>
        {
            return( <li>{e.id}   {e.name}   {e.salary}    {e.dept} {e.city}</li>     
            )
        })
    }
    </ul>
    </>
  )
}
