
import React from 'react';
import  './App.css'
// import AChild from './AChild'

// const data=createContext();
// const data1=createContext();
// export default function App()
// {
//   const name="John"
//   const age=23
//   return(
//     <>
//     <div className='container'>
//       <data.Provider value={name}>
//          <data1.Provider value={age}>
//          <AChild ></AChild>
//          </data1.Provider>
//      </data.Provider>
//     </div>  
//     </>
//   )
// }
// export {data,data1}

// import  A from './routing/A'
// const data=createContext()
// const data1=createContext();
// const name="John"
// const age=23


// export default function App() {
//   return (
//    <>
// <div className="container">
//   <data.Provider value={name}>
//   <data1.Provider value={age}>

//   <A></A>
//   </data1.Provider>
//   </data.Provider>
 
// </div>
//    </>
  
//   );
// }

// // export {data,data1};
// <div class="container">
  
//   <h1>Increment/decrement counter</h1>
//   <h4>on CSS and JS</h4>
  
//   <div class="quantity">
//     <a href="#" class="quantity__minus"><span>-</span></a>
//     <input name="quantity" type="text" class="quantity__input" value="1"/>
//     <a href="#" class="quantity__plus"><span>+</span></a>
//   </div>
  
// </div>

import { useSelector, useDispatch} from "react-redux";
import { incNumber , decNumber } from "./actions/index";

 const App = () =>{
  const myState = useSelector((state) => state.changeTheNumber);
const dispatch = useDispatch();

return(
  <>
  <div className="container">
   
   <h1>Increment/decrement counter</h1>
  <h4>on CSS and JS</h4>
<a title="Increment" className="quantity__plus" onClick={ () => dispatch(incNumber())}><span>+</span></a>

<input name="quantity_plus" type="text" className="quantity__input" value={myState} />
<a  title="Increment"  className="quantity__minus" onClick={ () => dispatch(decNumber())}><span>-</span></a>
</div>
  </> 
 )



  
}
export default App;