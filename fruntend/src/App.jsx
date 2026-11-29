
 import  "./app.css";
 import {Routes, Route, BrowserRouter} from 'react-router-dom';
import Home from "./Home";
import Create  from "./Create";
import 'bootstrap/dist/css/bootstrap.min.css'
import Read from "./Read";
import Edit from "./Edit";

 const App=()=>{
  
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/Create' element={<Create/>}/>
      <Route path='/Read/:sid' element={<Read/>}/>
      <Route path='/Edit/:sid' element={<Edit/>}/>
      
    </Routes>
    </BrowserRouter>
    </>
  )
 }

 export default App;