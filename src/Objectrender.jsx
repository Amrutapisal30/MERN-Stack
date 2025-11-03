import react from 'react'
function Objectrender()
{
   const employee={
        id:101,
        name:'john',
        sal:45000,
        dept:'it'
    }
    var d=new Date().toLocaleDateString()  //current date
    var t=new Date().toLocaleTimeString() //current time
    return(
        <>
            <h1 style={{color:'red',backgroundColor:'yellow',border:'1px solid black'}}>Employee Information</h1>
            <h2 style={{color:'blue',textAlign:'center'}}>Employee id:{employee.id}</h2> 
            <h2 style={{color:'blue',textAlign:'center'}}>Name:{employee.name}</h2> 
            <h2 style={{color:'blue',textAlign:'center'}}>Salary:{employee.sal}</h2>
            <h2 style={{color:'blue',textAlign:'center'}}>Department:{employee.dept}</h2>
            <h4>Current date: {d}</h4>
            <h4>Current time :{t}</h4>
        </>
    )

}
export default Objectrender;