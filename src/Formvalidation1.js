import React, { useState } from 'react'

function FormValidation1() {
    const [data,setData]=useState({
             uname:'',
             mno:'',
             email:'',
             password:'',
             confirmpassword:'',
        }
    )
    const [record,setRecord]=useState([])
    const[err,setErr]=useState({})
    const validateError={}
    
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
             setData({uname:"",mno:"",email:"",password:"",confirmpassword:""})
              if(!data.uname)
              {
                validateError.uname="Username is Required"
                alert("username required")
              }
              else if(!/^([A-Z]{1,1})+([a-z]{1,9})$/.test(data.uname))
              {
                validateError.uname="Invalid Username"
              }
              if(!data.mno)
              {
                validateError.mno="Mobile no is required"
              }
              else if(!/^([789]{1,1})+([0-9]{9,9})$/.test(data.mno))
              {
                validateError.mno="Invalid mobile no"
              }
              if(!data.email){
                validateError.email="Email id is required";}
              else if(!/\S+@\S+\.\S+/.test(data.email))
              {
                validateError.email="invalid enail id"
              }
              if(!data.password)
              {
                validateError.password="password is required"
              }
              else if(data.password.length<6)
              {
                  validateError.password="Password should be 8 charactes"
              }
              if(data.confirmpassword!==data.password)
                {
                    validateError.confirmpassword="password not matched"
                }
              setErr(validateError)
    }
  return (
  <>
  <div style={{margin:'auto',width:'400px'}}>
  <form action="" onSubmit={submitHandler}>
    <input type="text" name="uname" placeholder="Enter Username" onChange={txtHandler}></input><br></br><br></br>
    {err.uname &&<span style={{color:'red'}}>{err.uname}</span>}<br></br>

    <input type="text" name="mno" placeholder="Enter mno" onChange={txtHandler}></input><br></br><br></br>
    {err.mno &&<span style={{color:'red'}}>{err.mno}</span>}<br></br>
    
    <input type="text" name="email" placeholder="Enter email" onChange={txtHandler}></input><br></br><br></br>
    {err.email &&<span style={{color:'red'}}>{err.email}</span>}<br></br>
    
    <input type="text" name="password" placeholder="Enter password"onChange={txtHandler}></input><br></br><br></br>
    {err.password &&<span style={{color:'red'}}>{err.password}</span>}<br></br>

    <input type="text" name="confirmpassword" placeholder="Enter  confirm password"onChange={txtHandler}></input><br></br><br></br>
    {err.confirmpassword &&<span style={{color:'red'}}>{err.confirmpassword}</span>}<br></br>
    
    <input type="submit" value="submit"></input><br></br><br></br>

  </form>
  
  </div>
  </>
  )
}

export default FormValidation1;