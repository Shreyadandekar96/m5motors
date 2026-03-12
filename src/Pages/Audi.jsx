import React from "react";
import "./Audi.css";

import car1 from "../assets/bmw1.jpg";
import car2 from "../assets/bmw2.jpg";
import car3 from "../assets/bmw3.jpg";
import car4 from "../assets/bmw4.jpg";
import car5 from "../assets/bmw5.jpg";
import car6 from "../assets/car1.jpg";
import car7 from "../assets/car2.jpg";
import car8 from "../assets/car3.jpg";

const Audi = () => {

  const products = [
    { id:1, name:"Audi C-Class", price:8000, image:car1 },
    { id:2, name:"Audi E-Class", price:7500, image:car2 },
    { id:3, name:"Audi GLC", price:9000, image:car3 },
    { id:4, name:"Audi GLE", price:9200, image:car4 },
    { id:5, name:"Audi S-Class", price:10000, image:car5 },
    { id:6, name:"Audi AMG", price:7000, image:car6 },
    { id:7, name:"Audi G-Wagon", price:6500, image:car7 },
    { id:8, name:"Audi EQS", price:11000, image:car8 }
  ];

  return (
    <section className="mercedes-section">
      <h2>Audi Collection</h2>

      <div className="mercedes-container">

        {products.map((item) => (

          <div className="mercedes-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <h3 className="name-container">{item.name}</h3>

            <p className="price">${item.price}</p>

            <button className="cart-btn">Add to Cart</button>

          </div>

        ))}

      </div>
    </section>
  );
};

export default Audi;