

import image from "../images/Mobile2.jpg"
import mobile1 from "../images/mobile1.jpg"
import Header from "./Header";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";

function Product() {
  const navigate=useNavigate();
  const handleAddtoCart=()=>{
const isLoggedIn=localStorage.getItem("isloggedIn");

  if(isLoggedIn=="true"){
    navigate("/cart");
  }else{
    alert("Please Login First");
    navigate("/login");
  }
  };
  

  return (
    <>
      <Header />


      <div className="products">
        <div className="product">
         
          <img src={mobile1} alt="Product1" />
          <h3>Product1</h3>
          <p>$1000</p>
          <button onClick={handleAddtoCart}>Add to cart</button>
        </div>

        
      

        
      </div>

      <Footer />
    </>
  )
}

export default Product;
