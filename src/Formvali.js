import React, { useState } from 'react'

function Formvali() {
    const [data,setData]=useState({
        username:"",
        mno:"",
        email:"",
        password:"",
        confirmPassword:""
    })
    const [error,setError]=useState({})
    const validationError={}

    const [record,setRecord]=useState([])
    function submitHandler(e)
    {
         e.preventDefault()
         setRecord([...record,data])
         if(!data.username)
         {
            validationError.username="username is required"
         }
         else if(!/^([A-Z]{1,1})+([a-z]{1,9})$/.test(data.username))
         {
            validationError.username="invalid Username"
         }
         if(!data.mno)
            {
               validationError.mno="mno is required"
            }
            else if(!/^([789]{1,1})+([0-9]{9,9})$/.test(data.mno))
            {
               validationError.mno="invalid mno"
            }
       
         if(!data.email)
            {
               validationError.email="Email is required"
            }
            else if(!/\S+@\S+\.\S+/.test(data.email))
            {
               validationError.email="invalid Email"
            }
            if(!data.password)
                {
                   validationError.password="password is required"
                }
                else if(data.password.length<6)
                {
                   validationError.password="password should be at least 6 char"
                }

                if(data.confirmPassword!==data.password)
                {
                    validationError.confirmPassword="password not matched"
                }
         setError(validationError)
    }
    function txtHandler(e)
    {
        var name=e.target.name
        var value=e.target.value
        setData({...data,[name]:value})
    }
  return (
    <>
    <div style={{margin:'auto',width:'400px'}}>
<form action="" onSubmit={submitHandler}>
<input type="text"  name="username" placeholder='Enter Username' onChange={txtHandler}></input><br></br><br></br>
{error.username &&<span style={{color:'red'}}>{error.username}</span>}
<br></br>

<input type="text"  name="mno" placeholder='Enter Mobile number' onChange={txtHandler}></input><br></br><br></br>
{error.mno &&<span style={{color:'red'}}>{error.mno}</span>}
<br></br>
<input type="text"  name="email" placeholder='Enter Email' onChange={txtHandler}></input><br></br><br></br>
{error.email &&<span style={{color:'red'}}>{error.email}</span>}
<br></br>
<input type="text"  name="password" placeholder='Enter password' onChange={txtHandler}></input><br></br><br></br>
{error.password &&<span style={{color:'red'}}>{error.password}</span>}
<br></br>
<input type="text"  name="confirmPassword" placeholder='Enter password' onChange={txtHandler}></input><br></br><br></br>
{error.confirmPassword &&<span style={{color:'red'}}>{error.confirmPassword}</span>}
<br></br>
<input type="submit" value="submit"></input>

</form>

    </div>
    <table style={{border:'3px solid blue'}}>
        {
            record.map((e)=>
            {
                return(
                    <tr>
                        <td>{e.username}</td>
                        <td>{e.mno}</td>
                        <td>{e.email}</td>
                        <td>{e.password}</td>
                    </tr>
                )
            })
        }

    </table>
    </>
  )
}

export default Formvali