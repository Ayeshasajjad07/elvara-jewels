import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SafeImage from './SafeImage.jsx';
import { useCart } from '../context/CartContext.jsx';
export default function ProductCard({product,index=0}){const {addToCart}=useCart();return <motion.article className="product-card" initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.55,delay:(index%4)*.07}}><Link to={`/product/${product.id}`} className="product-image-wrap"><SafeImage src={product.image} alt={product.name} className="product-image"/><span className="view-label">Discover piece ↗</span></Link><div className="product-meta"><div><p className="eyebrow">{product.category}</p><Link to={`/product/${product.id}`} className="product-name">{product.name}</Link></div><strong>Rs. {product.price.toLocaleString('en-PK')}</strong></div><button className="text-button" onClick={()=>addToCart(product)}>+ Add to bag</button></motion.article>}
