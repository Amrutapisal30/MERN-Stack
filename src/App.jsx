// import react, { createContext } from 'react'
// import A1 from './A1'
// const data=createContext()
// const data1=createContext()
// function App()
// {
//   // var name="john"
//   var age=23
//   const user={
//     id:1,
//     city:'pune'
//   }
//   return(
//     <>
//     <h1>App Component</h1>
// <data.Provider value={user}>
//   <data1.Provider value={age}>
//     <A1></A1>
//     </data1.Provider>
//  </data.Provider>
//     </>
//   )
// }
// export default App;
// export {data,data1}

// import react from 'react'
// import A from './A'
// function App()
// {
//   const username='john'
//   const age=23
//   return(
//     <>
//     <A username={username} age={age}></A>
//     </>
//   )

// }
// export default App;

// import react from 'react'
// import {BrowserRouter,Routes,Route} from 'react-router-dom'
// import Home1 from './Home1'
// import About from './About'
// import Contact1 from './Contact1'
// import Navbar from './Navbar'
// import Help from './Help'
// import User from './User'
// import UserDetails from './userDetails'
// import UserList from './UserList'
// import Calculator from './Calculator'
// import Formvalidation from './Formvalidation'
// // import weatherapp from './weatherapp'
// import GetApi1 from './GetApi1'
// function App()
// {
//   return(        
//     <>
//     <BrowserRouter>
//     <Navbar></Navbar>
//     <Routes> 
//         <Route path="/home" element={<Home1></Home1>}></Route>
//         <Route path="/about" element={<About></About>}></Route>
//         <Route path="/contact" element={<Contact1></Contact1>}></Route>
//        <Route path="/help/:id" element={<Help></Help>}></Route>
//         <Route path="/user" element={<User></User>}>User</Route>
//   <Route path="/user/:id" element={<UserDetails></UserDetails>}></Route>
//     <Route path="/userdata/:id" element={<UserList></UserList>}></Route>
//     <Route path='/calculator' element={<Calculator></Calculator>}></Route>
//     <Route path='/formv' element={<Formvalidation></Formvalidation>}></Route>
//       {/* <Route path='/app1' element={<weatherapp></weatherapp>}></Route> */}

//       <Route path='/getapi1' element={<GetApi1></GetApi1>}></Route>
//     </Routes>
//   </BrowserRouter>
//     </>
//   )
// }
// export default App;
// import React,{Suspense,lazy} from 'react'
// import About2 from './About2'
 import React from 'react'
import Apple from './Apple'
//  import MemoComp from './MemoComp'
// const Home2=lazy(()=>import('./Home2'))
// //import Home2 from './Home2'

export default function App() {
  return (
    <>
    {/* <MemoComp></MemoComp> */}
    <Apple></Apple>
     {/* <h1>LazyLoading</h1>
    <Suspense fallback={<div>Please wait ...</div>}>
  
   <Home2></Home2>
   <About2></About2>
   </Suspense> */}
    </>
  )
}
