import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./CartContext";
import ProductPage from "../Components/ProductPage";
import CartPage from "../Components/CartPage";
import Navbar from "../Components/Navbar";

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
     <Navbar/>
        <Routes>
          <Route path="/" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}
