import { data, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useEffect, useState } from "react";

export default function Navbar() {
    const [Product,setProduct]=useState()
    const [showStore,setStore]=useState(false)
  const { cart } = useCart();
useEffect(()=>{
    fetch("https://fakestoreapi.com/products")
    .then(res =>res.json())
    .then(data=>setProduct(data))
    
},)
const HandleStore=()=>{
    setStore(true)
}

  return (
    <nav className="navbar">
     <h2>Watch Store</h2>
      <Link to="/cart" className="cart-link">
        🛒 Cart ({cart.length})
      </Link>
    </nav>
  );
}
