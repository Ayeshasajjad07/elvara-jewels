import React from 'react';
import { Link } from 'react-router-dom';
export default function Footer(){return <footer className="footer"><div><Link className="footer-brand" to="/">ÉLVARA JEWELS</Link><p>Timeless pieces. Meaningful moments.</p></div><div className="footer-links"><Link to="/shop">Shop</Link><Link to="/about">Our Story</Link><Link to="/contact">Contact</Link></div><small>© {new Date().getFullYear()} ÉLVARA JEWELS. Crafted with care.</small></footer>}
