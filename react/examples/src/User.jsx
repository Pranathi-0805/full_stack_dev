import { useEffect } from "react"
import { useState } from "react";

const User = () => {
    const [product,setProduct]=useState([]);
    useEffect(()=>{
        const  fetchData = async() => {
            const res=await fetch("https://fakestoreapi.com/products");
            const data=await res.json();
            console.log(data);
            setProduct(data);
        };
        fetchData();
    });

  return (
    <div id="user">{product.map((item)=>{
        return(
            <ul key={item.id}>
                <li id="products">
                    <img src={item.image}id="image"/>
                    <h1>{item.title}</h1>
                    <p>{item.price}</p>
                </li>
            </ul> );
    })};
            </div>
        )}
export default User