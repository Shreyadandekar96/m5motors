import React from "react";
import "./CarParts.css";
import { Navbar } from "../Components/Navbar";
import car from "../assets/car1.jpg";
import car1 from "../assets/car2.jpg";
import car2 from "../assets/car3.jpg";
import car3 from "../assets/bmw1.jpg";
const CarParts = () => {

  const sections = [
    {
      title: "Luxury Cars",
      text: "Explore our premium collection of luxury cars including BMW, Mercedes, and Audi. Experience power, performance, and elegance.",
      image: car
    },
    {
      title: "Performance Cars",
      text: "Discover high performance vehicles designed for speed, style, and advanced engineering technology.",
      image: car1
    },
    {
      title: "New Collection",
      text: "Browse our latest arrivals with modern designs, powerful engines, and premium comfort.",
      image: car2
    },
    {
      title: "Sports Edition",
      text: "Experience the thrill of sports cars with advanced aerodynamics and powerful engines.",
      image: car3
    }
  ];

  return (
    <>
      <Navbar />

      <section className="car-section">
<h3 className="explore-container">Explore car parts</h3>
        {sections.map((item, index) => (

          <div
            className={`car-row ${index % 2 !== 0 ? "reverse" : ""}`}
            key={index}
          >

            <div className="text-content">
              <h2>{item.title}</h2>
              <p>{item.text}</p>
              <button>About</button>
            </div>

            <div className="image-content">
              <img src={item.image} alt={item.title} />
            </div>

          </div>

        ))}

      </section>
    </>
  );
};

export default CarParts;