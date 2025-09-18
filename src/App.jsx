import React from "react";
import Home from "./components/Home";
import About from "./pages/About";
import Gyms from "./pages/Gyms";
import Classes from "./pages/Classes";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import Assistant from "./components/Assistant";
import { Route, Routes } from "react-router-dom";
import Training from "./pages/Practise";


const App = () => {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/gym" element={<Gyms />} />
      <Route path="/classes" element={<Classes />} />
      <Route path="/training" element={<Training />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
    <Footer />
      <Assistant />
    </>
  );
};

export default App;
