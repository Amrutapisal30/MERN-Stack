import react from 'react'
function Home()
{
    return(
        <>
          <h3 style={{color:'red',backgroundColor:'black',fontSize:'30px'}}>This is Home component</h3>

<img src="https://www.w3schools.com/w3images/architect.jpg" style={{width:'100%',height:'60%'}}></img>
          <button className='btn btn-primary'>Submit</button>
          <button className='btn btn-warning'>Add to cart</button>
        </>
    )
}
export default Home;