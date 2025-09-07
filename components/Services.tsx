"use client";

import {
  ChefHat,
  Users,
  Utensils,
  Coffee,
  Wine,
  Cake,
  Calendar,
  Music,
  Shield,
  UserCheck,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

interface Service {
  name: string;
  description: string;
  options?: Array<string | { name: string; description: string }>;
}

interface ServicesProps {
  data: Service[];
}

const serviceIcons: { [key: string]: any } = {
  "Buffet en estaciones": ChefHat,
  Aperitivos: Utensils,
  "Estación de Quesos": Wine,
  "Coffee Break": Coffee,
  "Walking Dinner": Users,
  "Postres Personales": Cake,
  Desayunos: Calendar,
  Bartender: Wine,
  Anfitrionas: UserCheck,
  Cantantes: Music,
  "Equipo de seguridad": Shield,
  Azafatas: Users,
  DJ: Music,
  Decoraciones: Sparkles,
};

export default function Services({ data }: ServicesProps) {
  return (
    <section id="services" className="py-32 relative overflow-x-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-stars opacity-30"></div>
      <div className="absolute inset-0 bg-[#243040]"></div>
      <div className="absolute top-20 left-20 w-32 h-32 bg-[#D4AF37] rounded-full blur-3xl opacity-15"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-[#D4AF37] rounded-full blur-3xl opacity-15"></div>
      <div className="absolute top-2/3 left-10 w-36 h-36 bg-[#D4AF37] rounded-full blur-3xl opacity-12"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            className="text-4xl md:text-6xl font-elegant font-bold mb-8 text-[#D4AF37]"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Nuestros Servicios
          </motion.h2>
          <motion.p 
            className="text-xl text-white/85 max-w-3xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            Experiencias culinarias y de entretenimiento excepcionales para
            eventos únicos
          </motion.p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {data.map((service, index) => {
            const IconComponent = serviceIcons[service.name] || ChefHat;
            // Imágenes específicas para cada servicio
               const serviceImages: { [key: string]: string } = {
                 'Buffet en estaciones': '696218',    // Buffet food display
                 'Aperitivos': '1267320',            // Appetizers and canapés
                 'Estación de Quesos': '4109111',    // Cheese and charcuterie board
                 'Coffee Break': '302899',           // Coffee and pastries
                 'Walking Dinner': '3184183',        // Elegant cocktail party
                 'Postres Personales': '1126728',    // Individual desserts
                 'Desayunos': '1484516',             // Breakfast spread
                 'Bartender': '2788792',             // Professional bartender
                 'Anfitrionas': '3184306',           // Professional hostess
                 'Cantantes': '1105666',             // Singer performing
                 'Equipo de seguridad': '8112198',   // Security personnel
                 'Azafatas': '3184306',              // Event staff
                 'DJ': '1763075',                    // DJ equipment
                 'Decoraciones': '1395967'           // Event decoration
               };
             const imageId = serviceImages[service.name] || '1395967'; // Fallback image

            return (
              <motion.div
                key={index}
                className="glass-premium rounded-3xl overflow-hidden hover-lift group relative"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              >
                {/* Large Service Image */}
                 <div className="w-full h-80 relative overflow-hidden">
                   <Image
                     src={`https://images.pexels.com/photos/${imageId}/pexels-photo-${imageId}.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop`}
                     alt={service.name}
                     width={800}
                     height={600}
                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                   />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1426]/80 via-[#0B1426]/20 to-transparent"></div>
                  
                  {/* Service Icon Overlay */}
                  <div className="absolute top-6 right-6 bg-[#D4AF37] p-4 rounded-2xl shadow-2xl">
                    <IconComponent className="text-[#0B1426]" size={32} />
                  </div>
                  
                  {/* Service Title Overlay */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-3xl font-elegant font-bold text-white mb-2 text-shadow-elegant">
                      {service.name}
                    </h3>
                  </div>
                </div>
                
                {/* Content Section */}
                <div className="p-8">
                  <p className="text-white/95 mb-8 leading-relaxed text-xl font-light">
                    {service.description}
                  </p>

                  {service.options && (
                    <div className="space-y-4">
                      <h4 className="text-[#D4AF37] font-elegant font-bold text-xl mb-6 flex items-center">
                        <div className="w-2 h-2 bg-[#D4AF37] rounded-full mr-3"></div>
                        Opciones Disponibles
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                         {service.options.map((option, optionIndex) => (
                           <div key={optionIndex} className="flex items-center space-x-3 bg-[#D4AF37]/5 p-3 rounded-xl">
                             <div className="w-2 h-2 bg-[#D4AF37] rounded-full flex-shrink-0"></div>
                             {typeof option === 'string' ? (
                               <span className="text-white/90 font-medium">{option}</span>
                             ) : (
                               <div>
                                 <span className="font-semibold text-[#D4AF37]">{option.name}</span>
                                 <p className="text-white/80 text-sm">{option.description}</p>
                               </div>
                             )}
                           </div>
                         ))}
                       </div>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
