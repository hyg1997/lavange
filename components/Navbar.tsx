"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Inicio", href: "#hero" },
    { name: "Nosotros", href: "#about" },
    { name: "Servicios", href: "#services" },
    { name: "Membresías", href: "#memberships" },
    { name: "Agenda", href: "#booking" },
    { name: "Contacto", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${
        isScrolled && !isMobileMenuOpen
          ? "glass-elegant shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="font-logo font-bold text-3xl text-gradient tracking-wide">
            LAVANGE
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="text-white hover:text-amber-400 transition-colors duration-300 font-medium"
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white z-[70] relative p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className="w-6 h-6 relative">
              <span
                className={`absolute block w-6 h-0.5 bg-current transform transition-all duration-300 ${
                  isMobileMenuOpen ? "rotate-45 top-3" : "top-1"
                }`}
              ></span>
              <span
                className={`absolute block w-6 h-0.5 bg-current transform transition-all duration-300 ${
                  isMobileMenuOpen ? "opacity-0" : "top-3"
                }`}
              ></span>
              <span
                className={`absolute block w-6 h-0.5 bg-current transform transition-all duration-300 ${
                  isMobileMenuOpen ? "-rotate-45 top-3" : "top-5"
                }`}
              ></span>
            </div>
          </button>
        </div>

        {/* Full Screen Mobile Menu */}
        <div
          className={`fixed inset-0 z-[50] md:hidden ${
            isMobileMenuOpen ? "block" : "hidden"
          }`}
        >
          {/* Solid Background Layer - Always fully opaque */}
          <div className="absolute inset-0 bg-[#0B1426]"></div>

          {/* Pattern and Effects Layer */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 pattern-stars opacity-20"></div>
            <div className="absolute top-20 left-20 w-32 h-32 bg-[#D4AF37] rounded-full blur-3xl opacity-10 animate-pulse"></div>
            <div
              className="absolute bottom-20 right-20 w-40 h-40 bg-[#D4AF37] rounded-full blur-3xl opacity-10 animate-pulse"
              style={{ animationDelay: "1s" }}
            ></div>
            <div
              className="absolute top-1/2 left-10 w-24 h-24 bg-[#D4AF37] rounded-full blur-3xl opacity-8 animate-pulse"
              style={{ animationDelay: "2s" }}
            ></div>
            <div
              className="absolute top-1/3 right-1/4 w-16 h-16 bg-[#D4AF37] rounded-full blur-2xl opacity-6 animate-pulse"
              style={{ animationDelay: "0.5s" }}
            ></div>
          </div>

          {/* Menu Content */}
          <div className="relative z-[55] flex flex-col items-center justify-center min-h-screen p-8">
            <div className="text-center mb-12">
              <h2 className="font-logo text-6xl font-bold text-gradient mb-4 tracking-wider text-shadow-elegant">
                LAVANGE
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mb-4"></div>
              <p className="text-white/80 font-elegant text-lg">
                Experiencias Culinarias Excepcionales
              </p>
            </div>

            <nav className="space-y-6">
              {navItems.map((item, index) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className="group block text-center py-5 px-10 text-white hover:text-[#D4AF37] transition-all duration-500 font-elegant text-2xl font-medium transform hover:scale-105 hover:bg-[#D4AF37]/10 rounded-2xl backdrop-blur-sm border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 hover:shadow-2xl hover:shadow-[#D4AF37]/20"
                >
                  <span className="relative">
                    {item.name}
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-[#D4AF37] transition-all duration-300 group-hover:w-full"></div>
                  </span>
                </button>
              ))}
            </nav>

            <div className="mt-16 text-center">
              <div className="flex justify-center space-x-4 mb-4">
                <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse"></div>
                <div
                  className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse"
                  style={{ animationDelay: "0.5s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse"
                  style={{ animationDelay: "1s" }}
                ></div>
              </div>
              <p className="text-white/60 font-elegant text-sm">
                Desliza hacia arriba para cerrar
              </p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
