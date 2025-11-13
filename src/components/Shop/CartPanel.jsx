import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../../context/CartContext";

const CartPanel = () => {
  const { cartItems, isCartOpen, toggleCart, removeFromCart, clearCart } = useCart();

  const total = cartItems.reduce((acc, item) => acc + item.price * 1000 * item.qty, 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Fondo oscuro */}
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
          ></motion.div>

          {/* Panel lateral */}
          <motion.div
            className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white z-50 shadow-2xl flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
          >
            {/* Encabezado */}
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-xl font-bold">Tu Carrito</h2>
              <button onClick={toggleCart} className="text-gray-500 hover:text-red-600 text-2xl">
                ✕
              </button>
            </div>

            {/* Lista de productos */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {cartItems.length === 0 ? (
                <p className="text-center text-gray-500 mt-10">Tu carrito está vacío</p>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 border-b pb-3"
                  >
                    <img src={item.img} alt={item.title} className="w-16 h-20 object-cover rounded-md" />
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="text-gray-500 text-sm">
                        {item.qty} x{" "}
                        {new Intl.NumberFormat("es-CO", {
                          style: "currency",
                          currency: "COP",
                          maximumFractionDigits: 0,
                        }).format(item.price * 1000)}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 text-sm"
                    >
                      Eliminar
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Total y botones */}
            <div className="p-4 border-t">
              <div className="flex justify-between mb-3 text-lg font-semibold">
                <span>Total:</span>
                <span>
                  {new Intl.NumberFormat("es-CO", {
                    style: "currency",
                    currency: "COP",
                    maximumFractionDigits: 0,
                  }).format(total)}
                </span>
              </div>
              <button
                onClick={clearCart}
                className="w-full bg-gray-200 py-2 rounded-md hover:bg-gray-300 transition mb-2"
              >
                Vaciar carrito
              </button>
              <button className="w-full bg-blue-700 text-white py-2 rounded-md hover:bg-blue-800 transition">
                Ir al pago
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartPanel;
