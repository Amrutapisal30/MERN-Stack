import react from 'react'
import './Home.css'
function Home()
{
   return(
    <div classNameName='container w-100 bg-info'>
        {/* <h1 classNameName='text-primary text-center'>This is Home page</h1>
        <h2 classNameName='text-danger '>welcome students</h2>
        <button classNameName='btn btn-success'>Click Me</button>
        <button classNameName='btn btn-danger   m-5'>Submit</button>
        <button classNameName='lg'>Login</button> */}

<div className="row bg-info">
  <div className="col-6">div1</div>
  <div className="col-6">div2</div>
</div>
<div className="row bg-danger">
  <div className="col-4">chart1</div>
  <div className="col-4">chart2</div>
  <div className="col-4">chart3</div>
</div>

<div className="row bg-success">
  <div className="col-3"></div>
  <div className="col-3">b</div>
  <div className="col-3">c</div>
<div className="col-3">d</div>
</div>
    </div>
   )
}
export default Home;