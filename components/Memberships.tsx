"use client";

import { Crown, Star, Check } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

interface Membership {
  type: string;
  price: number;
  benefits: string[];
}

interface MembershipsProps {
  data: Membership[];
}

export default function Memberships({ data }: MembershipsProps) {
  const handleMembershipClick = (membershipType: string, price: number) => {
    const message = `¡Hola! Estoy interesado en la membresía ${membershipType} de $${price}. Me gustaría obtener más información sobre los beneficios y el proceso de inscripción.`;
    const whatsappUrl = `https://wa.me/51999999999?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="memberships" className="py-32 relative overflow-x-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-constellation opacity-30"></div>
      <div className="absolute inset-0 bg-[#0B1426]"></div>
      <div className="absolute top-20 left-20 w-32 h-32 bg-[#D4AF37] rounded-full blur-3xl opacity-15"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-[#D4AF37] rounded-full blur-3xl opacity-15"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            className="text-4xl md:text-6xl font-elegant font-bold mb-8 text-[#D4AF37]"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Membresías Exclusivas
          </motion.h2>
          <motion.p 
            className="text-xl text-white/85 max-w-3xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            Accede a beneficios únicos y experiencias premium diseñadas para ti
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {data.map((membership, index) => (
            <motion.div
              key={index}
              className={`relative glass-premium rounded-3xl p-12 hover-lift group ${
                membership.type === "VIP" ? "ring-2 ring-[#D4AF37] bg-gradient-to-br from-[#D4AF37]/5 to-transparent" : ""
              }`}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
            >
              {/* Premium corner decoration */}
              <div className="absolute top-0 left-0 w-24 h-24 bg-[#D4AF37]/10 rounded-br-3xl"></div>
              <div className="absolute bottom-0 right-0 w-16 h-16 bg-[#D4AF37]/5 rounded-tl-3xl"></div>
              {/* Background Image */}
              <div className="absolute top-0 right-0 w-32 h-32 opacity-10 overflow-hidden rounded-tr-3xl">
                <Image
                  src="https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop"
                  alt="Membership"
                  width={200}
                  height={200}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {membership.type === "VIP" && (
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                  <div className="bg-[#D4AF37] text-[#0B1426] px-8 py-3 rounded-full font-elegant font-bold text-lg flex items-center space-x-3 shadow-2xl">
                    <Crown size={20} />
                    <span>PREMIUM</span>
                  </div>
                </div>
              )}

              <div className="text-center mb-10 relative z-10">
                <div className="flex justify-center mb-4">
                  {membership.type === "VIP" ? (
                    <Crown className="text-amber-400" size={48} />
                  ) : (
                    <Star className="text-amber-400" size={48} />
                  )}
                </div>
                
                <h3 className="text-4xl font-logo font-bold text-white mb-4 group-hover:text-[#D4AF37] transition-colors duration-300">
                  {membership.type}
                </h3>
                
                <div className="text-5xl font-elegant font-bold text-[#D4AF37] mb-6 text-shadow-elegant">
                  ${membership.price}
                </div>
                
                <p className="text-white/70 text-xl font-normal">por mes</p>
              </div>

              <ul className="space-y-5 mb-10 relative z-10">
                {membership.benefits.map((benefit, benefitIndex) => (
                  <li key={benefitIndex} className="flex items-center space-x-4 group/item">
                    <div className="bg-[#D4AF37]/20 p-2 rounded-full group-hover/item:bg-[#D4AF37] transition-colors duration-300">
                      <Check className="text-[#D4AF37] group-hover/item:text-[#0B1426] transition-colors duration-300" size={16} />
                    </div>
                    <span className="text-white/95 font-medium text-lg">{benefit}</span>
                  </li>
                ))}
              </ul>

              <button 
                 onClick={() => handleMembershipClick(membership.type, membership.price)}
                 className="w-full bg-[#D4AF37] hover:bg-[#B8941F] text-[#0B1426] py-5 rounded-2xl font-elegant font-bold text-xl transition-all duration-500 hover:shadow-2xl hover:scale-105 relative overflow-hidden group/btn"
               >
                <span className="relative z-10">Seleccionar {membership.type}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></div>
              </button>
             </motion.div>
           ))}
         </div>
      </div>
    </section>
  );
}