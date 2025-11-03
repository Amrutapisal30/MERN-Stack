import React, { useState } from 'react'

function FormValidation() {
    const [data,setData]=useState({
             uname:'',
             mno:'',
             email:'',
             password:''
        }
    )
    const [record,setRecord]=useState([])
    function txtHandler(e)
    {
           var name=e.target.name;
           var value=e.target.value;
           //console.log(`${name} : ${value}`);  
           setData({...data,[name]:value})
          
    }
    function submitHandler(e)
    {
             e.preventDefault()
             setRecord([...record,data])
             setData({uname:"",mno:"",email:"",password:""})
    }
  return (
  <>
  <div style={{margin:'auto',width:'400px'}}>
  <form action="" onSubmit={submitHandler}>
    <input type="text" name="uname" placeholder="Enter Username" onChange={txtHandler}></input><br></br><br></br>

    <input type="text" name="mno" placeholder="Enter mno" onChange={txtHandler}></input><br></br><br></br>

    <input type="text" name="email" placeholder="Enter email" onChange={txtHandler}></input><br></br><br></br>
    
    <input type="text" name="password" placeholder="Enter password"onChange={txtHandler}></input><br></br><br></br>

    <input type="submit" value="submit"></input><br></br><br></br>

  </form>
  <table className="table table-bordered bg-info">
  {
    record.map((e)=>
    {
        return(
            <tr>
                <td>{e.uname}</td>
                <td>{e.mno}</td>
                <td>{e.email}</td>
                <td>{e.password}</td>
            </tr>
        )
    })
  }</table>
  </div>
  </>
  )
}

export default FormValidation