import React from "react";
import heroBg from "../../assets/hero-bg.png"; // reemplaza con tu imagen real

const Hero = () => {
  return (
    <>
    <section
      className="relative w-full h-[100vh] flex items-center justify-center bg-cover bg-center"
  style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* 🔹 Capa de sombra para contraste */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* 🔹 Contenido */}
      <div className="relative z-10 max-w-5xl mx-auto text-center px-6 text-white">
        <h1 className="text-4xl sm:text-6xl font-bold leading-tight drop-shadow-lg">
          Lo hacemos através de...{" "}
        
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-gray-100 max-w-2xl mx-auto drop-shadow">
          la educacion,la filosofia,la psicología y la fé.
        </p>

        <div className="mt-10">
          <a
            href="#"
            className="inline-block bg-blue-700 text-white px-8 py-3 rounded-full font-medium hover:bg-blue-800 transition-all duration-300 shadow-md hover:shadow-lg"
          >
            Conoce más
          </a>
        </div>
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
    
    <section className="w-full bg-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl sm:text-5xl font-bold text-gray-800 mb-6">
            Bienvenidos a la <span className="text-blue-700">educación clásica</span>
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Promovemos un modelo educativo basado en valores, conocimiento y disciplina, 
            donde el aprendizaje se convierte en una experiencia transformadora.
          </p>
        </div>
      </section>
    

    </>
  );
};

export default Hero;
