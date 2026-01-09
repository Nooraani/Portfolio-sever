import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const product = {
    id: 1,
    title: "Fire-Boltt Phoenix Smartwatch",
    price: 2999,
    image:
        "https://m.media-amazon.com/images/I/61gscZYmaoL._SL1500_.jpg",
};

export default function ProductPage() {
    const [Product, setProduct] = useState()
    const [showStore, setStore] = useState(false)
    const { addToCart } = useCart();
    const navigate = useNavigate();
    const [FeedBack, setfeedback] = useState(false)
    const handleAddToCart = () => {
        addToCart(product);
        navigate("/cart");
    };
    const HandleFeedback = () => {
        setfeedback(true)
    }
useEffect(()=>{
    fetch("https://fakestoreapi.com/products")
    .then(res =>res.json())
    .then(data=>setProduct(data))
    
},)
const HandleStore=()=>{
    setStore(true)
}

    return (
        <div className="product-container">
            <div className="image-section">
                <img src={product.image} alt="Smart Watch" />
            </div>

            <div className="product-info">
                <h1>{product.title}</h1>
                <h3>₹{product.price}</h3>

                <button onClick={HandleFeedback}>
                    About watch {FeedBack ? <ul className="About-watch">
                        <li> Large HD Touch Display</li>
                    <li>Heart Rate & SpO₂ Monitor</li>
                    <li>Bluetooth Calling</li>
                    <li>Up to 7 Days Battery</li>
                    </ul>: null}
                </button>
                  <button onClick={handleAddToCart}>
                    Add to Cart
                </button>
                

                <p>
                    A stylish and powerful smartwatch designed for fitness,
                    productivity, and daily lifestyle needs.
                </p>

                <button onClick={HandleFeedback}>
                    Show FeedBack {FeedBack ? <div className="testimonials">
                        ⭐⭐⭐⭐⭐ <br />
                        “Looks premium and works smoothly.” – Rohit <br />
                        “Best smartwatch under budget.” – Aman
                    </div> : null}
                </button>
    <h2><button onClick={HandleStore}>Watch Store</button></h2>
     {showStore?Product.map((val)=>{
        return (
            <>
            <div className="">
        <img src={val.image} alt="Smart Watch" />
      </div> 
            </>
        )
     }):null}
            
            </div>
        </div>
    );
}
