import React, { useEffect,useState } from 'react'
import axios from 'axios'

function Nodeapi() {
    const [data, setData] = useState(null);

  useEffect(() => {
    // Make a GET request to the Node.js API
    axios.get('http://localhost:3030/list')
      .then(response => {
        console.log(response)
      //  setData(response.data.message);
      })
      .catch(error => {
        console.error('There was an error making the request:', error);
      });
  }, []);
  return (
  <>
   <div>
      <h1>React and Node.js Integration</h1>
      {/* {data ? <p>{data}</p> : <p>Loading...</p>} */}
    </div>
  </>
  )
}

export default Nodeapi