 import React from 'react';
import ReactDom from 'react-dom';
 import './index.css';
 import App from './App';
// import 'bootstrap/dist/css/bootstrap.css';
// //ReactDOM.render(<App></App>,document.getElementById('root'))

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
  
//     <App></App>
  
// );


import store from "./store";
import { Provider } from "react-redux";

//store.subscribe() => console.log(store.getState()));
ReactDom.render(
 <React.StrictMode>
  <Provider store = {store}>
  <App />
  </Provider>
 </React.StrictMode>,
 document.getElementById('root')
);
