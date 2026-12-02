import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById } from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
const { id } = useParams();
const [product, setProduct] = useState(null);
const navigate	= useNavigate(); 

  const {addToCart, cartItems} = useCart();
	const productInCart = cartItems.find((item) => item.id === product.id);

	const productQuantityLabel = productInCart ? `(${productInCart.quantity})`
	: ""; // "" means empty cart 

useEffect(() => {
	const foundProduct = getProductById(id);

	if(!foundProduct){
		navigate("/")
		return;

	}

		setProduct(foundProduct)
}, [id]); 

if (!product) {
	return 
<h1 className="page">Loading product...</h1>

};


  return ( <div className="page"> <div className="container">
	<div className="product-detail">
		<div className="product-detail-image">
	<img src={product.image} alt={product.name} />
		</div>
		<div className="product-detail-content">
		<h1 className="product-detail-name">{product.name}</h1>
		<p className="product-detail-price">${product.price}</p>
		<p className="product-detail-description">{product.description}</p>
		<button className="btn btn-primary">Add to Cart</button>
		</div>
	</div>
	</div>
	</div> 
	); 
} 