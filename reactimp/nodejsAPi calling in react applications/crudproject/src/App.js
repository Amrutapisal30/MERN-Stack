
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import './App.css';
import Appcomp from './Appcomp';
import  AddStudent from './AddStudent'
import EditComp from './EditComp';

function App() {
  return (
  <>
    <BrowserRouter>
  <Routes>
    <Route path='/' element={<Appcomp></Appcomp>}></Route>
    <Route path='/add' element={<AddStudent></AddStudent>}></Route>
  <Route path='/update/:id' element={<EditComp></EditComp>}></Route>
  </Routes>
  </BrowserRouter>
  </>
  );
}

export default App;
