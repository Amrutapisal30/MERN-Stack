import react from 'react'
function Arraex()
{              
    const courses=["java","python","mern stack","testing","php"]
    return(
        <>
        {
      courses.map((e)=>
      {
        if(e.length>=5) 
        {
         return(
            <p>{e}</p>
          )
        }
    })
    }
     </>
       )
    
}
export default Arraex;
// task-
// 1)To display employee whose salary is greater than 20000
// 2)to display employee whose city is pune 
// 3)Create a component that takes an array of names and displays them using map
// 4)Create a component that takes an array of names and displays them capitalized using map.
// 5)Create a component that takes an array of numbers and display only odd numbers using map.
// 6)create a car object having modelno,name,price and display it.

