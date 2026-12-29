import React, { useState } from 'react';
export default function SafeImage({src,alt='',className=''}) {
 const [failed,setFailed]=useState(false);
 return <img className={className} src={failed?'/jewellery-fallback.svg':src} alt={alt} loading="lazy" onError={()=>setFailed(true)} />;
}
