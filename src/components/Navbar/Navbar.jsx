import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../../assets/Logo.png';

const navbarlinks = [
  { id: 1, title: "Inicio", link: "/" },
  { id: 2, title: "Quienes somos", link: "#" },
  { id: 3, title: "Que hacemos", link: "#" },
  { id: 4, title: "Marcas", link: "#" },
  { id: 5, title: "Medium", link: "#" },
  { id: 6, title: "Cursos", link: "#" },
  { id: 7, title: "Tienda", link: "/shop" }, // ✅ Ruta real
  { id: 8, title: "Contacto", link: "#" },
];

const navbarRedes = [
  { id: 1, title: "Instagram", link: "https://www.instagram.com", Icon: 'bi bi-instagram' },
  { id: 2, title: "Tiktok", link: "https://www.tiktok.com", Icon: 'bi bi-tiktok' },
];

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const timeoutRef = useRef(null);
  const timeoutRefProfile = useRef(null);
  const location = useLocation();

  // 🔹 Efecto de scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ------- FUNCIONES PARA “Marcas” -------
  const openDropdown = () => {
    clearTimeout(timeoutRef.current);
    timeoutRef.current = null;
    setIsDropdownOpen(true);
  };

  const closeDropdown = () => {
    if (timeoutRef.current) return;
    timeoutRef.current = setTimeout(() => {
      setIsDropdownOpen(false);
      timeoutRef.current = null;
    }, 200);
  };

  const cancelClose = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  // ------- FUNCIONES PARA PERFIL -------
  const openProfile = () => {
    clearTimeout(timeoutRefProfile.current);
    setIsProfileOpen(true);
  };

  const closeProfile = () => {
    timeoutRefProfile.current = setTimeout(() => setIsProfileOpen(false), 150);
  };

  // ✅ Estilo del Navbar según el scroll
  const navClasses = `fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
    scrolled
      ? 'bg-gray-900 text-white shadow-lg backdrop-blur-md border-b border-gray-700'
      : 'bg-white/10 text-gray-800 backdrop-blur-sm border-b border-white/20'
  }`;

  return (
    <nav className={navClasses}>
      <div className="flex justify-between items-center sm:px-12 sm:py-6 px-4 py-3">
        {/* ✅ LOGO */}
        <div>
          <Link to="/">
            <img src={Logo} alt="Logo del sitio" className="w-[200px]" />
          </Link>
        </div>

        {/* ✅ MENÚ PRINCIPAL */}
        <div>
          <ul className="flex sm:space-x-8 space-x-4">
            {navbarlinks.map((link) => (
              <li key={link.id} className="relative">
                {link.id === 4 ? (
                  // 🔹 Dropdown “Marcas”
                  <div
                    className="relative"
                    onMouseEnter={openDropdown}
                    onMouseLeave={closeDropdown}
                  >
                    <span
                      className="flex items-center gap-1 sm:text-lg text-sm hover:text-blue-400 transition-all duration-200 cursor-pointer"
                    >
                      {link.title}
                      <i
                        className={`bi bi-chevron-down text-xs transition-transform duration-200 ${
                          isDropdownOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                      ></i>
                    </span>

                    <div
                      onMouseEnter={cancelClose}
                      onMouseLeave={closeDropdown}
                      className={`absolute left-0 mt-2 w-52 bg-gradient-to-b from-white/95 to-blue-50/95 backdrop-blur-md border border-gray-200 rounded-2xl shadow-2xl transition-all duration-200 ease-out ${
                        isDropdownOpen
                          ? 'opacity-100 visible translate-y-0'
                          : 'opacity-0 invisible -translate-y-1'
                      }`}
                    >
                      <ul className="py-3">
                        <li>
                          <a href="#" className="flex items-center gap-2 px-5 py-2 text-gray-700 hover:bg-blue-100 hover:text-blue-900 rounded-lg transition-all">
                            <i className="bi bi-speedometer2"></i> TDRobótica
                          </a>
                        </li>
                        <li>
                          <a href="#" className="flex items-center gap-2 px-5 py-2 text-gray-700 hover:bg-blue-100 hover:text-blue-900 rounded-lg transition-all">
                            <i className="bi bi-people"></i> Academia-XS
                          </a>
                        </li>
                        <li>
                          <a href="#" className="flex items-center gap-2 px-5 py-2 text-gray-700 hover:bg-blue-100 hover:text-blue-900 rounded-lg transition-all">
                            <i className="bi bi-gear"></i> ClassXLive
                          </a>
                        </li>
                        <hr className="my-2 border-gray-200" />
                        <li>
                          <a href="#" className="flex items-center gap-2 px-5 py-2 text-gray-700 hover:bg-red-100 hover:text-red-600 rounded-lg transition-all">
                            <i className="bi bi-box-arrow-right"></i> Cerrar sesión
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                ) : link.id === 7 ? (
                  // ✅ "Tienda" con React Router
                  <Link
                    to="/shop"
                    className={`sm:text-lg text-sm transition-transform hover:scale-110 transform inline-block duration-200 ${
                      location.pathname === '/shop' ? 'text-blue-500 font-semibold' : 'hover:text-blue-400'
                    }`}
                  >
                    {link.title}
                  </Link>
                ) : (
                  <a
                    className="sm:text-lg text-sm hover:text-blue-400 transition-transform hover:scale-110 transform inline-block duration-200"
                    href={link.link}
                  >
                    {link.title}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* ✅ REDES + PERFIL */}
        <div className="flex items-center space-x-5">
          {/* Redes */}
          <ul className="flex space-x-4">
            {navbarRedes.map((link) => (
              <li key={link.id}>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block transition-transform duration-200 transform hover:scale-125"
                  href={link.link}
                >
                  <i
                    className={`${link.Icon} sm:text-2xl text-lg hover:text-blue-400 transition-all duration-200`}
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* Perfil */}
          <div
            className="relative"
            onMouseEnter={openProfile}
            onMouseLeave={closeProfile}
          >
            <button className="flex items-center justify-center text-gray-700 dark:text-white hover:text-blue-400 transition-all">
              <i className="bi bi-person-circle sm:text-2xl text-xl"></i>
            </button>

            <div
              className={`absolute right-0 mt-2 w-44 bg-white/90 backdrop-blur-md border border-gray-200 rounded-2xl shadow-xl transition-all duration-200 ${
                isProfileOpen
                  ? 'opacity-100 visible translate-y-0'
                  : 'opacity-0 invisible -translate-y-1'
              }`}
            >
              <ul
                className="py-3"
                onMouseEnter={openProfile}
                onMouseLeave={closeProfile}
              >
                <li><a href="#" className="block px-5 py-2 text-gray-700 hover:bg-blue-100 hover:text-blue-900 rounded-lg">Mi perfil</a></li>
                <li><a href="#" className="block px-5 py-2 text-gray-700 hover:bg-blue-100 hover:text-blue-900 rounded-lg">Configuración</a></li>
                <hr className="my-2 border-gray-200" />
                <li><a href="#" className="block px-5 py-2 text-gray-700 hover:bg-red-100 hover:text-red-600 rounded-lg">Cerrar sesión</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
