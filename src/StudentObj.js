import React from 'react'

function StudentObj() {
    const student=[
        {rollno:1,name:"nisha",m1:45,m2:56,m3:89},
        {rollno:2,name:"pooja",m1:67,m2:77,m3:88},
        {rollno:3,name:"anuja",m1:34,m2:86,m3:45},
        {rollno:4,name:"priya",m1:54,m2:52,m3:79}
     ]
  return (
    <>
    <table border="3" cellPadding={'10px'}>
        <tr>
            <th>Rollno</th>
            <th>Name</th>
            <th>M1</th>
            <th>M2</th>
            <th>M3</th>
        </tr>
        {student.map((e)=>{
                return(<tr>
                    <td>{e.rollno}</td>
                    <td>{e.name}</td>
                    <td>{e.m1}</td>
                    <td>{e.m2}</td>
                    <td>{e.m3}</td>
                  </tr>)
            })
        }
    </table>
    </>
  )
}

export default StudentObj