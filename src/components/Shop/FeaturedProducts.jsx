// src/components/Shop/FeaturedProducts.jsx
import React from "react";
import { motion } from "framer-motion";

// Imágenes de ejemplo (usa los mismos productos o nuevos)
import book1 from "../../assets/products/book1.png";
import book2 from "../../assets/products/book2.png";
import book3 from "../../assets/products/book3.png";

// ✅ Función para formatear precios a COP
const formatCOP = (value) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value * 1000);

const featured = [
  { id: 1, title: "Aprendiendo a pensar", price: 49, img: book1 },
  { id: 2, title: "Robótica básica", price: 59, img: book2 },
  { id: 3, title: "Metodologías educativas", price: 39, img: book3 },
];

const FeaturedProducts = () => {
  return (
    <section className="bg-gray-900 text-white py-24">
      {/* 🔹 Título */}
      <motion.h2
        className="text-3xl sm:text-5xl font-bold text-center mb-16"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Libros <span className="text-blue-400">Recomendados</span>
      </motion.h2>

      {/* 🔹 Contenedor de productos */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6">
        {featured.map((product, index) => (
          <motion.div
            key={product.id}
            className="bg-white text-gray-900 rounded-2xl shadow-lg overflow-hidden group"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
          >
            {/* Imagen */}
            <div className="overflow-hidden">
              <img
                src={product.img}
                alt={product.title}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Contenido */}
            <div className="p-6 flex flex-col items-center text-center">
              <h3 className="text-xl font-semibold mb-2">{product.title}</h3>
              <p className="text-blue-700 font-bold text-lg mb-4">
                {formatCOP(product.price)}
              </p>
              <button className="bg-blue-700 text-white px-6 py-2 rounded-full hover:bg-blue-800 transition-all duration-300 shadow-md hover:shadow-lg">
                Ver más
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;
