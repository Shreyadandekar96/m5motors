import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

import { Home } from "./Pages/Home";
import CarParts from "./Pages/CarParts";
import Bmw from "./Pages/Bmw";
import Audi from "./Pages/Audi";
import Mercedes from "./Pages/Mercedes";
import { Navbar } from "./Components/Navbar";

function App() {
  return (
    <Router>

      {/* Navbar visible on all pages */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/carparts" element={<CarParts />} />
        <Route path="/Bmw" element={<Bmw />} />
        <Route path="/audi" element={<Audi />} />
        <Route path="/mercedes" element={<Mercedes />} />
      </Routes>

    </Router>
  );
}

export default App;