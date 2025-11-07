    import React from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";

const stats = [
  { id: 1, value: 10, suffix: "k", label: "Clientes" },
  { id: 2, value: 20, suffix: "k", label: "Alcaldías" },
  { id: 3, value: 500, suffix: "k", label: "Colegios" },
  { id: 4, value: 50, suffix: "k", label: "Centros de investigación" },
  { id: 5, value: 20, suffix: "k", label: "Proyectos de impacto" },
  { id: 6, value: 3, suffix: "k", label: "Pedidos web" },
];

const StatsSection = () => {
  return (
    <section className="w-full bg-neutral-900 text-white py-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-6 sm:px-12">

        {/* 🟦 Texto principal a la izquierda */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold leading-snug">
            <span className="text-blue-500">12 años </span>
            <span className="text-white">transformando</span>
            <br />
            <span className="text-gray-300">
              la educación de la región con la mejor pedagogía
            </span>
          </h2>

          <p className="mt-6 text-gray-400 max-w-md text-lg leading-relaxed">
            A lo largo de más de una década, hemos construido una comunidad
            educativa que impulsa la innovación, la ciencia y la formación
            humana en todo el territorio nacional.
          </p>
        </motion.div>

        {/* 📊 Estadísticas a la derecha */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-center"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              className="flex flex-col items-center justify-center bg-neutral-800 rounded-2xl py-8 shadow-md hover:shadow-blue-800/30 transition-all duration-300 hover:-translate-y-1"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <h3 className="text-4xl sm:text-5xl font-extrabold text-blue-500 mb-2">
                <CountUp end={stat.value} duration={2} enableScrollSpy />{stat.suffix}
              </h3>
              <p className="text-gray-300 text-sm sm:text-base">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
      {/* 🌊 Curva de transición entre secciones */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
          <svg
            className="relative block w-[calc(100%+1.3px)] h-[50px]"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M985.66 92.83C906.67 72 823.78 31 743.84 14.19c-82.26-17.22-168.06-16.21-250.45 0.53C406.9 30.86 320.7 67.69 233.41 89.54 155.39 109.3 76.17 114.85 0 103.74V120h1200V95.8c-72.63 13.79-149.39 21.02-214.34-2.97z"
              className="fill-white"
            ></path>
          </svg>
        </div>


    </section>
  );
};

export default StatsSection;
