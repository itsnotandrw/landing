// src/components/Shop/ProductCard.jsx
import React from "react";
import { motion } from "framer-motion";
import { useCart } from "../../context/CartContext"; // hook del carrito

const ProductCard = ({ product, onOpen }) => {
  const { addToCart } = useCart();

  // ✅ Validación segura del precio
  const priceValue = Number(product.price);
  const formattedPrice = isNaN(priceValue)
    ? "N/A"
    : new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0,
      }).format(priceValue * 1000);

  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100"
    >
      <div className="aspect-[3/4] bg-gray-100 overflow-hidden flex items-center justify-center">
        <img
          src={product.img}
          alt={product.title}
          className="object-cover w-full h-full"
        />
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-lg">{product.title}</h3>
        <p className="text-sm text-gray-500">{product.author}</p>

        <div className="mt-4 flex items-center justify-between">
          {/* 🔹 Precio */}
          <div>
            <span className="text-xl font-bold text-blue-700">
              {formattedPrice}
            </span>
            <span className="text-sm text-gray-500 ml-1">COP</span>
          </div>

          {/* 🔹 Botones */}
          <div className="flex items-center space-x-2">
            <button
              onClick={onOpen}
              className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm hover:bg-blue-700 transition"
            >
              Ver
            </button>
            <button
              onClick={() => addToCart(product)}
              className="border px-3 py-1 rounded-md text-sm hover:bg-gray-50 transition"
            >
              Añadir
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default ProductCard;
