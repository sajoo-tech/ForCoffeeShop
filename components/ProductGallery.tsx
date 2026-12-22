"use client";
import {useState} from "react";
export default function ProductGallery({images,name}:{images:string[];name:string}){
 const [active,setActive]=useState(0);
 return <div className="detail-gallery"><div className="detail-gallery-main"><img src={images[active]} alt={name}/></div>{images.length>1&&<div className="detail-thumbnails" aria-label="Ürün görselleri">{images.map((src,i)=><button type="button" key={src} className={active===i?"active":""} onClick={()=>setActive(i)} aria-label={`Görsel ${i+1}`}><img src={src} alt=""/></button>)}</div>}</div>;
}