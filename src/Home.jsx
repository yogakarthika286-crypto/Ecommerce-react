import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";
import SearchBar from "./components/SearchBar";
import "./App.css";

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const totalAmount = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="container">
    
      <h1 className="title">E-Commerce Store</h1>

      <SearchBar search={search} setSearch={setSearch} />


      <div className="products">
  {filteredProducts.length > 0 ? (
    filteredProducts.map((product) => (
      <ProductCard
        key={product.id}
        product={product}
        addToCart={addToCart}
      />
    ))
  ) : (
    <h2 style={{ color: "white", textAlign: "center" }}>
      No Products Found
    </h2>
  )}
</div>
    </div>
  );
}

export default Home;