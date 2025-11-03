import React from 'react'

function Objectrender() {
    const employee=[
        { id:101,name:"john",salary:45000,dept:"it"   },
        { id:102,name:"martin",salary:55000,dept:"comp"   },
        { id:103,name:"blake",salary:77000,dept:"entc"   },
        { id:104,name:"tiger",salary:34000,dept:"civil"},   
     ]
  return (
    <>
    <ul>
        {
            employee.map((e)=>
            {
                return(<li>{e.id} {e.name}{e.salary}{e.dept}</li>)
            })
        }
    </ul>
    </>
     )
}
 
export default Objectrender