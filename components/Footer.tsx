import { Heart, Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-[#2E3D4F]/30 mt-20">
      <div className="absolute inset-0 bg-[#0B1426]"></div>
      <div className="absolute inset-0 pattern-spotlights opacity-30"></div>
      <div className="absolute top-20 left-20 w-32 h-32 bg-[#D4AF37] rounded-full blur-3xl opacity-15"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-[#D4AF37] rounded-full blur-3xl opacity-15"></div>
      <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-[#D4AF37] rounded-full blur-3xl opacity-10"></div>
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2 relative">
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-2xl"></div>
            <h3 className="text-5xl font-logo font-bold text-[#D4AF37] mb-8 tracking-wide text-shadow-elegant relative z-10">LAVANGE</h3>
            <p className="text-white/90 mb-10 max-w-lg leading-relaxed font-elegant text-xl relative z-10">
              Creando experiencias excepcionales a través de eventos únicos y catering de alta calidad.
            </p>
            <div className="flex space-x-8 relative z-10">
              <a href="#" className="group">
                <div className="bg-[#D4AF37]/10 p-4 rounded-2xl group-hover:bg-[#D4AF37] transition-all duration-300 transform group-hover:scale-110">
                  <Instagram className="text-white/70 group-hover:text-[#0B1426] transition-colors duration-300" size={28} />
                </div>
              </a>
              <a href="#" className="group">
                <div className="bg-[#D4AF37]/10 p-4 rounded-2xl group-hover:bg-[#D4AF37] transition-all duration-300 transform group-hover:scale-110">
                  <Facebook className="text-white/70 group-hover:text-[#0B1426] transition-colors duration-300" size={28} />
                </div>
              </a>
              <a href="#" className="group">
                <div className="bg-[#D4AF37]/10 p-4 rounded-2xl group-hover:bg-[#D4AF37] transition-all duration-300 transform group-hover:scale-110">
                  <Twitter className="text-white/70 group-hover:text-[#0B1426] transition-colors duration-300" size={28} />
                </div>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="relative">
            <h4 className="text-white font-elegant font-bold mb-8 text-2xl">Enlaces Rápidos</h4>
            <ul className="space-y-4">
              <li><a href="#hero" className="text-white/80 hover:text-[#D4AF37] transition-all duration-300 font-medium text-lg flex items-center group">
                <span className="w-2 h-2 bg-[#D4AF37]/50 rounded-full mr-3 group-hover:bg-[#D4AF37] transition-colors duration-300"></span>
                Inicio
              </a></li>
              <li><a href="#about" className="text-white/80 hover:text-[#D4AF37] transition-all duration-300 font-medium text-lg flex items-center group">
                <span className="w-2 h-2 bg-[#D4AF37]/50 rounded-full mr-3 group-hover:bg-[#D4AF37] transition-colors duration-300"></span>
                Nosotros
              </a></li>
              <li><a href="#services" className="text-white/80 hover:text-[#D4AF37] transition-all duration-300 font-medium text-lg flex items-center group">
                <span className="w-2 h-2 bg-[#D4AF37]/50 rounded-full mr-3 group-hover:bg-[#D4AF37] transition-colors duration-300"></span>
                Servicios
              </a></li>
              <li><a href="#memberships" className="text-white/80 hover:text-[#D4AF37] transition-all duration-300 font-medium text-lg flex items-center group">
                <span className="w-2 h-2 bg-[#D4AF37]/50 rounded-full mr-3 group-hover:bg-[#D4AF37] transition-colors duration-300"></span>
                Membresías
              </a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="relative">
            <h4 className="text-white font-elegant font-bold mb-8 text-2xl">Contacto</h4>
            <ul className="space-y-5 text-white/80">
              <li className="flex items-center font-medium text-lg">
                <div className="bg-[#D4AF37]/20 p-2 rounded-full mr-4">
                  <span className="text-[#D4AF37]">📍</span>
                </div>
                Lima, Perú
              </li>
              <li className="flex items-center font-medium text-lg">
                <div className="bg-[#D4AF37]/20 p-2 rounded-full mr-4">
                  <span className="text-[#D4AF37]">📞</span>
                </div>
                +51 902 068 980
              </li>
              <li className="flex items-center font-medium text-lg">
                <div className="bg-[#D4AF37]/20 p-2 rounded-full mr-4">
                  <span className="text-[#D4AF37]">✉️</span>
                </div>
                cateringlavangue@gmail.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#2E3D4F]/40 mt-20 pt-12 text-center relative">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="bg-[#D4AF37] w-12 h-1 rounded-full"></div>
          </div>
          <div className="text-white/80 flex items-center justify-center font-elegant text-xl">
             © 2024 LAVANGE. Hecho con 
             <div className="bg-[#D4AF37]/20 p-2 rounded-full mx-3">
               <Heart className="text-[#D4AF37]" size={20} />
             </div>
             para eventos excepcionales.
           </div>
        </div>
      </div>
    </footer>
  );
}