// src/components/Shop/ShopPage.jsx
import React, { useState, useMemo } from "react";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";
import { motion } from "framer-motion";
import CartButton from "./CartButton";
import CartPanel from "./CartPanel";


import book1 from "../../assets/products/book1.png";
import book2 from "../../assets/products/book2.png";
import book3 from "../../assets/products/book3.png";
import book4 from "../../assets/products/book4.png";

// ✅ Formateador a COP (mantener)
const formatCOP = (value) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value * 1000);

// ✅ Productos de ejemplo
const productsData = [
  { id: 1, title: "Aprendiendo a pensar", author: "Autor A", price: 49, img: book1, desc: "Libro introductorio sobre filosofía.", category: "Filosofía" },
  { id: 2, title: "Robótica básica", author: "Autor B", price: 59, img: book2, desc: "Manual práctico para principiantes.", category: "Tecnología" },
  { id: 3, title: "Metodologías educativas", author: "Autor C", price: 39, img: book3, desc: "Enfoques pedagógicos modernos.", category: "Educación" },
  { id: 4, title: "Proyectos escolares", author: "Autor D", price: 29, img: book4, desc: "Actividades y proyectos para clase.", category: "Didáctica" },
];

const ShopPage = () => {
  const [selected, setSelected] = useState(null); // producto para modal
  const [selectedCategory, setSelectedCategory] = useState("Todos"); // categoría activa
  const [searchTerm, setSearchTerm] = useState(""); // búsqueda
  const [sortBy, setSortBy] = useState("relevance"); // ordenamiento

  // categorías
  const categories = ["Todos", ...new Set(productsData.map((p) => p.category))];

  // 1) filtrar por categoría + búsqueda
  const filtered = useMemo(() => {
    return productsData.filter((p) => {
      const matchesCategory = selectedCategory === "Todos" || p.category === selectedCategory;
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        p.title.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  // 2) ordenar según sortBy (no mutamos "filtered")
  const sortedProducts = useMemo(() => {
    const arr = [...filtered];
    switch (sortBy) {
      case "price-asc":
        return arr.sort((a, b) => a.price - b.price);
      case "price-desc":
        return arr.sort((a, b) => b.price - a.price);
      case "alpha-asc":
        return arr.sort((a, b) => a.title.localeCompare(b.title));
      case "alpha-desc":
        return arr.sort((a, b) => b.title.localeCompare(a.title));
      default:
        return arr; // relevance (original order filtered)
    }
  }, [filtered, sortBy]);

  return (
    <main className="min-h-screen bg-gray-50 pt-28">
      {/* Encabezado */}
      <header className="bg-white shadow-sm sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Tienda — Libros</h1>
            <p className="text-gray-500">Explora nuestra colección educativa</p>
          </div>

          {/* Buscador */}
          <div className="flex items-center gap-4 w-full md:w-auto">
            <input
              type="search"
              placeholder="Buscar libro, autor, categoría..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border rounded-full px-4 py-2 w-full md:w-80 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />

            {/* Select de ordenamiento */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border rounded-full px-4 py-2 bg-white"
              aria-label="Ordenar productos"
            >
              <option value="relevance">Relevancia</option>
              <option value="price-asc">Precio: menor → mayor</option>
              <option value="price-desc">Precio: mayor → menor</option>
              <option value="alpha-asc">A → Z</option>
              <option value="alpha-desc">Z → A</option>
            </select>
          </div>
        </div>
      </header>

      {/* Filtros por categoría */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-wrap gap-3 justify-center sm:justify-start">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full border transition-all duration-300 ${
              selectedCategory === cat
                ? "bg-blue-700 text-white border-blue-700 shadow-md"
                : "bg-white text-gray-700 hover:bg-blue-50 border-gray-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid de productos (filtrados + ordenados) */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {sortedProducts.length > 0 ? (
            sortedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={{
                  ...product,
                  priceFormatted: formatCOP(product.price),
                }}
                onOpen={() => setSelected(product)}
              />
            ))
          ) : (
            <p className="text-center col-span-full text-gray-500 text-lg">
              No se encontraron productos que coincidan con tu búsqueda.
            </p>
          )}
        </motion.div>
      </section>

      <CartButton />
<CartPanel />


      {/* Modal */}
{selected && (
  <ProductModal
    product={{
      ...selected,
      priceFormatted: formatCOP(selected.price), // ✅ formato separado
    }}
    onClose={() => setSelected(null)}
  />
)}
      
    </main>
    
  );
};

export default ShopPage;
