// src/components/Shop/CartButton.jsx
import React from "react";
import { useCart } from "../../context/CartContext";
import { motion } from "framer-motion";

const CartButton = () => {
  const { toggleCart, cartItems } = useCart();

  return (
    <motion.button
      onClick={toggleCart}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 bg-blue-700 hover:bg-blue-800 text-white p-4 rounded-full shadow-lg z-50 flex items-center justify-center"
    >
      <i className="bi bi-cart3 text-2xl"></i>

      {/* 🔴 Contador de productos */}
      {cartItems && cartItems.length > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-semibold w-5 h-5 flex items-center justify-center rounded-full">
          {cartItems.length}
        </span>
      )}
    </motion.button>
  );
};

export default CartButton;
