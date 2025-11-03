import React, { useState } from 'react'

function Contact() {
  const [data,setData]=useState(
    {
       uname:'',
       mno:'',
       eid:'',
       pass:''
    }  
  )
  const [result,setResult]=useState([])
  function txtHandler(e)
  {
    var name=e.target.name;
    var value=e.target.value;
    //console.log(name,value)
    setData({...data,[name]:value})
  }
  function submitHandler(e)
  {
   e.preventDefault()
    setResult([...result,data])
    setData({uname:"",mno:"",eid:"",pass:""})
     
  }
  return (
    <div>
        <h1>This is contact component</h1>
        <form action=" " onSubmit={submitHandler}>
        <label>Enter name:</label>
        <input type="text" name="uname" id="uname" onChange={txtHandler}></input><br></br><br></br>

        <label>Enter Mno:</label>
        <input type="text" name="mno" id="mno" onChange={txtHandler}></input><br></br><br></br>

        <label>Enter Email:</label>
        <input type="text" name="eid" id="eid" onChange={txtHandler}></input><br></br><br></br>

        <label>Enter Password:</label>
        <input type="text" name="pass" id="pass" onChange={txtHandler}></input><br></br><br></br>
        
        <input type="submit" value="submit" ></input>
     
        </form>
        <table className='table table-bordered'>
          <tr>
        <th>username</th>
        <th>Mno</th>
        <th>Emailid</th>
        <th>Password</th>
    </tr>
          {
     
        result.map((e)=>
        {
          return(
            <tr>
              <td>{e.uname}</td>
              <td>{e.mno}</td>
              <td>{e.eid}</td>
              <td>{e.pass}
                </td></tr>
            
          )
        })
}
        </table>

    </div>
  )
}

export default Contact