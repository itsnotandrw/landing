import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import BrandsSection from "./components/BrandsSection/BrandsSection";
import StatsSection from "./components/StatsSection/StatsSection";
import QuoteSection from "./components/QuoteSection/QuoteSection";
import Footer from "./components/Footer/Footer";
import ShopPage from "./components/Shop/ShopPage";
import FeaturedProducts from "./components/Shop/FeaturedProducts";

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Hero />
              <BrandsSection />
              <StatsSection />
              <QuoteSection />
              <Footer />
            </>
          }
        />

        <Route
          path="/shop"
          element={
            <>
              <Navbar />
              <ShopPage />
              <FeaturedProducts />   {/* ✅ Nueva sección añadida */}
              <Footer />
            </>
          }
        />
      </Routes>
    </>
  );
}

export default App; // ✅ Esta línea es CRUCIAL
