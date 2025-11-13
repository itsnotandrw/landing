import React, { createContext, useContext, useState } from "react";

// ✅ Creamos el contexto
const CartContext = createContext();

// Hook personalizado para usar el contexto fácilmente
export const useCart = () => useContext(CartContext);

// ✅ Proveedor de contexto (envuelve toda la app)
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // 🛒 Añadir producto al carrito
  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  // ❌ Eliminar producto
  const removeFromCart = (id) =>
    setCartItems((prev) => prev.filter((p) => p.id !== id));

  // 🔄 Cambiar cantidad
  const updateQty = (id, qty) =>
    setCartItems((prev) =>
      prev.map((p) => (p.id === id ? { ...p, qty } : p))
    );

  // 🧹 Vaciar carrito
  const clearCart = () => setCartItems([]);

  const toggleCart = () => setIsCartOpen(!isCartOpen);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        isCartOpen,
        toggleCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
