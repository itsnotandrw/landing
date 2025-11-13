// src/components/Shop/ProductModal.jsx
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../../context/CartContext";

const ProductModal = ({ product, onClose }) => {
  const { addToCart } = useCart();

  if (!product) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded-2xl shadow-xl max-w-3xl w-full mx-4 overflow-hidden"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Imagen */}
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/2 bg-gray-100 flex items-center justify-center">
              <img
                src={product.img}
                alt={product.title}
                className="object-contain max-h-96 p-6"
              />
            </div>

            {/* Info */}
            <div className="md:w-1/2 p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">{product.title}</h2>
                <p className="text-gray-600 text-sm mb-4">{product.author}</p>
                <p className="text-gray-700 mb-6">{product.desc}</p>
                <p className="text-xl font-bold text-blue-700">
    {product.priceFormatted ??
      new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0,
      }).format(product.price * 1000)}
                </p>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => {
                    addToCart(product);
                    onClose();
                  }}
                  className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition-all"
                >
                  Añadir al carrito
                </button>
                <button
                  onClick={onClose}
                  className="border px-5 py-2 rounded-lg hover:bg-gray-100 transition-all"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProductModal;
