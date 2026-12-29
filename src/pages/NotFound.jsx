import React from 'react';import {Link} from 'react-router-dom';
export default function NotFound(){return <main className="not-found"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>A little detour.</h1><p>The page you are looking for may have moved.</p><Link className="button button-dark" to="/">Return home ↗</Link></main>}
