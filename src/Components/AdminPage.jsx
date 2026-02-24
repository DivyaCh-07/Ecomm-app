import { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";

function Admin() {
  
  const [products, setProducts] = useState([]);

  
  useEffect(() => {
    const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(storedProducts);
  }, []);

 
  const deleteProduct = (id) => {
    const updatedProducts = products.filter((p) => p.id !== id);

    
    localStorage.setItem("products", JSON.stringify(updatedProducts));

   
    setProducts(updatedProducts);

    alert("Product deleted successfully!");
  };

  return (
    <>
      <Header />
<h1>Admin Page</h1>
      <div style={{ padding: "20px" }}>
        <h2> Admin Page</h2>

        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {products.map((p) => (
            <div
              key={p.id}
              style={{
                border: "1px solid black",
                margin: "10px",
                padding: "10px",
                width: "250px",
              }}
            >
              <img src={p.thumbnail} width="200" />
              <h3>{p.title}</h3>
              <p>Category: {p.category}</p>
              <p>Price: ${p.price}</p>

              <button
                onClick={() => deleteProduct(p.id)}
                style={{ background: "red", color: "white", padding: "5px" }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Admin;
