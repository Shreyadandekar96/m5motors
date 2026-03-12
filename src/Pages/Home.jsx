import React from 'react';

import {Hero} from "../Components/Hero";
import {Navbar} from "../Components/Navbar";
import {About} from "../Components/About";
import {Products} from "../Components/Products";
import {Contactform} from "../Components/Contactform";
import {Contact} from "../Components/Contact";

export const Home = () => {
  return (
    <>
    
     <Navbar/>
    <Hero />
    <About/>
    <Products/>
<Contactform />
<Contact/>
    </>
  )
}
