import React from "react";
import { motion } from "framer-motion";
import Logo from "../../assets/Logo.png"; // ✅ mismo logo que en el navbar

const Footer = () => {
  return (
    <footer className="bg-neutral-900 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-1 sm:grid-cols-2 gap-12 items-center">

        {/* 🔹 LOGO + descripción */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center sm:items-start text-center sm:text-left"
        >
          <img
            src={Logo}
            alt="Logo institucional"
            className="w-[600px] mb-6 "
          />
          <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
            Formación integral para una nueva generación de estudiantes,
            inspirando el pensamiento crítico, la creatividad y el amor por el conocimiento.
          </p>
        </motion.div>

        {/* 🔹 DATOS DE CONTACTO */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center sm:items-end text-center sm:text-right space-y-3"
        >
          <h3 className="text-lg font-semibold text-white mb-2">Contáctanos</h3>

          <p>
            <i className="bi bi-envelope-fill text-blue-500 mr-2"></i>
            contacto@xschool.com
          </p>

          <p>
            <i className="bi bi-telephone-fill text-blue-500 mr-2"></i>
            +57 310 456 7890
          </p>

          <p>
            <i className="bi bi-geo-alt-fill text-blue-500 mr-2"></i>
            Calle 45 # 18-92, Zipaquirá, Colombia
          </p>

          {/* 🔹 Redes sociales */}
          <div className="flex space-x-4 mt-4">
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-500 transition-colors text-xl"
            >
              <i className="bi bi-instagram"></i>
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-500 transition-colors text-xl"
            >
              <i className="bi bi-facebook"></i>
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-500 transition-colors text-xl"
            >
              <i className="bi bi-linkedin"></i>
            </a>
          </div>
        </motion.div>
      </div>

      {/* 🔹 Línea inferior */}
      <div className="border-t border-gray-800 mt-12 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} XSchool. Todos los derechos reservados.
      </div>
    </footer>
  );
};

export default Footer;
