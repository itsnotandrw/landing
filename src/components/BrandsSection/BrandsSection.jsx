import React from "react";
import { motion } from "framer-motion";

// 🔹 Logos circulares (íconos principales)
import classxliveLogo from "../../assets/classxlive.png";
import triviumLogo from "../../assets/trivium.png";
import tdroboticaLogo from "../../assets/tdrobotica.png";
import resolveLogo from "../../assets/resolve.png";

// 🔹 Logos horizontales o con texto (para mostrar debajo)
import classxliveText from "../../assets/classxlivelogo.png";
import triviumText from "../../assets/triviumlogo.png";
import tdroboticaText from "../../assets/tdroboticalogo.png";
import resolveText from "../../assets/resolvelogo.png";

const brands = [
  
  {
    id: 1,
    name: "ClassXLive",
    icon: classxliveLogo,
    logoText: classxliveText,
    link: "#",
    bg: "from-emerald-200 to-emerald-100from-blue-200 to-blue-100",
    desc: "Educar en el Ser",
  },
  {
    id: 2,
    name: "Trivium",
    icon: triviumLogo,
    logoText: triviumText,
    link: "#",
    bg: "from-blue-200 to-blue-100",
    desc: "Educar en el Pensar",
  },
  {
    id: 3,
    name: "TDRobótica",
    icon: tdroboticaLogo,
    logoText: tdroboticaText,
    link: "https://tdrobotica.co",
    bg: "from-red-200 to-red-100",
    desc: "Educar en el Hacer",
  },
  {
    id: 4,
    name: "Resolve",
    icon: resolveLogo,
    logoText: resolveText,
    link: "#",
    bg: "from-yellow-200 to-yellow-100",
    desc: "Educar en Resolver/Servir",
  },
];

const BrandsSection = () => {
  return (
    <section className="w-full bg-white py-24">
      {/* Título */}
      <motion.h2
        className="text-3xl sm:text-5xl font-bold text-center text-gray-800 mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Nuestras <span className="text-blue-700">Marcas</span>
      </motion.h2>

      {/* Cuadrícula */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-6 sm:px-12">
        {brands.map((brand, index) => (
          <motion.a
            key={brand.id}
            href={brand.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`group flex flex-col items-center justify-center bg-gradient-to-b ${brand.bg} rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-500 p-10 text-center border border-gray-200`}
          >
            {/* Logo principal */}
            <img
              src={brand.icon}
              alt={brand.name}
              className="w-32 h-32 object-contain mb-4 transition-transform duration-300 group-hover:scale-105"
            />

            {/* Logo de texto */}
            <img
              src={brand.logoText}
              alt={`${brand.name} logo`}
              className="w-36 h-auto object-contain mb-3"
            />

            {/* Descripción */}
            <p className="text-gray-700 text-base font-medium max-w-[240px] text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {brand.desc}
            </p>

            {/* Línea inferior animada */}
            <div className="mt-4 w-10 h-1 bg-blue-700 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center rounded-full"></div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default BrandsSection;