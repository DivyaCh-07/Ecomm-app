import { BrowserRouter, HashRouter, Route, Routes } from "react-router-dom";
import Home from "./Components/Home";
import "./Components/styles.css"
import Product from "./Components/Product";
import Cart from "./Components/Cart";
import Login from "./Components/Login";
import Logout from "./Components/LogOut";
import Products1 from "./Components/Products1";
import Signup from "./Components/Signup";
import Admin from "./Components/AdminPage";


function App(){
  return(
    <>
    <HashRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
     {/*<Route path="/Products" element={<Product/>}/>*/} 
      <Route path="/login" element={<Login/>}/>
      <Route path="/cart" element={<Cart/>}/>
      <Route path="/logout" element={<Logout/>}/>
       <Route path="/Products1" element={<Products1/>}/>
        <Route path="/Signup" element={<Signup/>}/>
        <Route path="/Admin" element={<Admin/>}/>
     

    </Routes>
    </HashRouter>
    </>
  )
}
export default App