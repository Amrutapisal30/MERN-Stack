import react from 'react'

function JsxExp()
{
    var id=10
    var name="john"
    var d=new Date().toLocaleDateString();
    var t=new Date().toLocaleTimeString();
    const student =
    {
        rollno:1,
        name:"Blake",
        age:23,
        city:"pune"
    }
    return(<>
       <h1>Id: {id} </h1>
       <h1>Name: {name}</h1>
       <div style={{border:'5px solid black',width:'500px',height:'350px',backgroundColor:'cyan',margin:'auto'}}>
       <h1>Rollno : {student.rollno}</h1>
       <h1>NAme: {student.name}</h1>
       <h1>Age: {student.age}</h1>
       <h1>City :{student.city}</h1>
       <h3> Today Date:{d}</h3>
       <h3>Today Time: {t}</h3>
       </div>
    </>)
}
export default JsxExp; 