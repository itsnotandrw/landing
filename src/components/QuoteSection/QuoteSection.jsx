import React from "react";
import { motion } from "framer-motion";
import quoteBg from "../../assets/quote-bg.png"; // 🔹 Cambia por tu imagen real

const QuoteSection = () => {
  return (


    <section
      className="relative w-full h-[80vh] flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${quoteBg})` }}
    >


      {/* 🔹 Capa oscura encima de la imagen */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* 🔹 Contenido */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-3xl"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Comillas superiores */}
        <motion.span
          className="block text-6xl text-blue-500 mb-4"
          initial={{ scale: 0.6, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          ...
        </motion.span>

        {/* Frase principal */}
        <motion.h2
          className="text-white text-2xl sm:text-4xl font-light italic leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
        >
          "Hay que conseguir que el mundo en tres dimensiones sea más atractivo que el de pantallas"
        </motion.h2>

        {/* Comillas inferiores */}
        <motion.span
          className="block text-2xl text-blue-500 mt-4 "
          initial={{ scale: 0.6, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
        Catherine L'Ecuyer
        </motion.span>
      </motion.div>
    </section>
  );
};

export default QuoteSection;
