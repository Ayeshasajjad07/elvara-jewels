import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
const links=[['Home','/'],['Shop','/shop'],['Our Story','/about'],['Journal','/posts'],['Contact','/contact']];
export default function Navbar(){const {count}=useCart();return <header className="site-header"><Link className="brand" to="/"><span className="brand-mark">É</span><span>ÉLVARA<small>JEWELS</small></span></Link><nav>{links.map(([label,to])=><NavLink key={to} to={to} end={to==='/'} className={({isActive})=>isActive?'active':''}>{label}</NavLink>)}</nav><Link className="bag-link" to="/cart">Bag <span>{count}</span></Link></header>}
