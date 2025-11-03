import react from 'react'

function Contact()
{
    return(
        <>
          <h3 style={{color:'yellow',backgroundColor:'black',fontSize:'30px'}}>This is Contact component</h3>

          <h3>Registration Form</h3>
          <form>
            <lable>Name:</lable>
            <input type="text"></input>
            <br></br> <br></br>

            <lable>Email:</lable>
            <input type="email"></input>
            <br></br><br></br>

            <label>Contact no:</label>
            <input type="text"></input>
            <br></br><br></br>

           <label>Birth Date:</label>
           <input type="date"></input>
           <br></br><br></br>

           <label>Gender:</label>
             <label><input type="radio" value="male"name="gender"/>Male</label>         
            <label><input type="radio" value="female" name="gender"   />Female</label>
          </form>
          <input type="submit" value="submit"></input>
        </>
    )
}
export default Contact;