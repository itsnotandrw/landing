import Hero from "./components/Hero/Hero"
import Navbar from "./components/Navbar/Navbar"
import BrandsSection from "./components/BrandsSection/BrandsSection";
import StatsSection from "./components/StatsSection/StatsSection";
import QuoteSection from "./components/QuoteSection/QuoteSection";
import Footer from "./components/Footer/Footer";



function App() {
  

  return (
    <>
    <Navbar/>
    <Hero/>
    <BrandsSection />
    <StatsSection /> {/* 🔹 Aquí se renderiza la nueva sección */}
    <QuoteSection />
    <Footer />  
    </>
  )
}

export default App
