import react from 'react'
import './About.css';
function About()
{
    return(
        <>
          <h3>About</h3>
          <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>

          <div className="container">
            <div className="row">
              <div className='col-3'>
                <div class="card" >
                    <img src="https://www.w3schools.com/w3images/team2.jpg" className="card-img-top" alt="..."></img>
                    <div className="card-body">
                    <h5 className="card-title">John Doe</h5>
                    <h6 >CEO & Founder</h6>
                    <p className="card-text">Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum.</p>
                    <a href="#" className="btn btn-primary">Contact</a>
                    </div>
                </div>
              </div>
              <div className='col-3'>
              <div className="card" style={{width: "18rem"}}>
                          <img src="https://www.w3schools.com/w3images/team1.jpg" class="card-img-top" alt="..."></img>
                          <div className="card-body">
                          <h5 className="card-title">Jane Doe</h5>
                          <h6 className="card-title">Architect</h6>
                          <p className="card-text">Phasellus eget enim eu lectus faucibus vestibulum. Suspendisse sodales pellentesque elementum.</p>
                          <a href="#" className="btn btn-primary">Contact</a>
               </div>
            </div>
              </div>
              <div className='col-3 bg-info'>cart3</div>
              <div className='col-3 bg-danger'>cart4</div>
            </div>
          </div>
        </>
    )
}
export default About;