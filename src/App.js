import React from 'react'
import PageNotFound from './PageNotFound'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import {BrowserRouter,Route,Routes} from "react-router-dom"
import Navbar from './Navbar'
import User from './User'
import Profile from './Profile'
import UserProfile from './UserProfile'
import AdminProfile from './AdminProfile'
import UserDetails from './UserDetails'

import Help from './Help'
import Formvali from './Formvali'
function App() {
  return (
<>
<BrowserRouter>
<Navbar></Navbar>
<Routes>
  <Route path="/home" element={<Home></Home>}>Home</Route>
  <Route path="/about" element={<About></About>}>About</Route>
  <Route path="/contact" element={<Contact></Contact>}>Contact</Route>
  
  <Route path="/profile" element={<Profile></Profile>}>
       <Route path="userp" element={<UserProfile></UserProfile>}></Route>
       <Route path="admin" element={<AdminProfile></AdminProfile>}></Route>
  </Route>
  <Route path="/user" element={<User></User>}>User</Route>
  <Route path="/user/:id" element={<UserDetails></UserDetails>}></Route>
  <Route path="/help/:id" element={<Help></Help>}></Route>
  <Route path="*" element={<PageNotFound></PageNotFound>}></Route>
  <Route path="/formv" element={<Formvali></Formvali>}></Route>
</Routes>
</BrowserRouter>
</>
 )
}
export default App;
// export default App
// //localhost:300/help/2--- params route

// import React, { createContext } from 'react'
// // import UseRefex from './UseRefex'
// // import GetAPI from './GetAPI'
// // import UseMemoExample from './UseMemoExample'
// // import UseCallbackExample from './UseCallbackExample'
// // import PutApiExample from './PutApiExample'

// // import A from'./A'
// // import B from './B'
// import A1 from './A1'
// const data=createContext()
// const data1=createContext()
// function App() {
//   const name="Rohit"
// const age=56
//   return (
//     <>

// {/* <A></A>
// <B></B> */}
// {/* <UseMemoExample></UseMemoExample> */}
// {/* <UseCallbackExample></UseCallbackExample> */}
// {/* <UseRefex></UseRefex> */}

// <data.Provider value={name}>
//   <data1.Provider value={age}>
//     <A1></A1>
//   </data1.Provider>
// </data.Provider>

//     </>
//   )
// }

// export default App;
// export {data,data1};