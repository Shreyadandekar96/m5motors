import React from "react";
import "./Products.css";
import car1 from "../assets/car1.jpg";
import car2 from "../assets/car2.jpg";
import car3 from "../assets/car3.jpg";

export const Products = () => {
  const products = [
    {
      id: 1,
      name: "BMW M5",
      price: "$8,000",
      rating: "⭐⭐⭐⭐⭐",
      image: car1
    },
    {
      id: 2,
      name: "Audi RS7",
      price: "$5,000",
      rating: "⭐⭐⭐⭐",
      image: car2
    },
    {
      id: 3,
      name: "Mercedes AMG",
      price: "$5,000",
      rating: "⭐⭐⭐⭐⭐",
      image: car3
    }
  ];

  return (
    <section className="products">
      <h2>Our Products</h2>

      <div className="product-container">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p className="price">{item.price}</p>
            <p className="rating">{item.rating}</p>
          </div>
        ))}
      </div>
    </section>
  );
};