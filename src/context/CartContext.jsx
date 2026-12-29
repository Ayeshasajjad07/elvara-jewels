import React, { createContext, useContext, useMemo, useState } from 'react';
import { products } from '../data/products.js';
const CartContext = createContext(null);
export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const addToCart = (product) => setItems(current => {
    const found = current.find(item => item.id === product.id);
    return found ? current.map(item => item.id === product.id ? {...item, quantity:item.quantity+1} : item) : [...current, {...product, quantity:1}];
  });
  const changeQuantity = (id, amount) => setItems(current => current.map(item => item.id === id ? {...item, quantity:item.quantity+amount} : item).filter(item => item.quantity > 0));
  const removeFromCart = id => setItems(current => current.filter(item => item.id !== id));
  const clearCart = () => setItems([]);
  const count = items.reduce((sum,item)=>sum+item.quantity,0);
  const subtotal = items.reduce((sum,item)=>sum+item.price*item.quantity,0);
  const value = useMemo(()=>({items,addToCart,changeQuantity,removeFromCart,clearCart,count,subtotal}),[items,count,subtotal]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart(){ const value=useContext(CartContext); if(!value) throw new Error('useCart must be used inside CartProvider'); return value; }
