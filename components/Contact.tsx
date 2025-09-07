"use client";

import { MapPin, Clock, Mail, Phone, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

interface ContactProps {
  data: {
    location: string;
    hours: string;
    email: string;
    phone: string;
    cta: string;
  };
}

export default function Contact({ data }: ContactProps) {
  const handleWhatsAppClick = () => {
    const whatsappNumber = "51902068980";
    const message = "¡Hola! Me gustaría obtener más información sobre sus servicios.";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="contact" className="py-32 relative overflow-x-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-diamonds opacity-30"></div>
      <div className="absolute inset-0 bg-[#062249]"></div>
      <div className="absolute top-20 left-20 w-32 h-32 bg-[#D4AF37] rounded-full blur-3xl opacity-15"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-[#D4AF37] rounded-full blur-3xl opacity-15"></div>
      <div className="absolute top-1/3 left-10 w-30 h-30 bg-[#D4AF37] rounded-full blur-3xl opacity-12"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            className="text-4xl md:text-6xl font-elegant font-bold mb-8 text-[#D4AF37]"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Contáctanos
          </motion.h2>
          <motion.p 
            className="text-xl text-white/85 max-w-3xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            Estamos aquí para hacer realidad el evento de tus sueños
          </motion.p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="glass-elegant rounded-2xl p-10">
                <h3 className="text-2xl font-bold text-white mb-6">Información de Contacto</h3>
                
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-[#D4AF37] p-3 rounded-full">
                      <MapPin className="text-[#0B1426]" size={24} />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Ubicación</p>
                      <p className="text-white font-medium">{data.location}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="bg-[#D4AF37] p-3 rounded-full">
                      <Clock className="text-[#0B1426]" size={24} />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Horario</p>
                      <p className="text-white font-medium">{data.hours}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="bg-[#D4AF37] p-3 rounded-full">
                      <Mail className="text-[#0B1426]" size={24} />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Email</p>
                      <a href={`mailto:${data.email}`} className="text-[#D4AF37] hover:text-[#B8941F] transition-colors font-medium">
                        {data.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="bg-[#D4AF37] p-3 rounded-full">
                      <Phone className="text-[#0B1426]" size={24} />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Teléfono</p>
                      <a href={`tel:${data.phone}`} className="text-[#D4AF37] hover:text-[#B8941F] transition-colors font-medium">
                        {data.phone}
                      </a>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleWhatsAppClick}
                  className="w-full mt-8 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-2 hover:shadow-2xl hover:scale-105"
                >
                  <MessageCircle size={24} />
                  <span>{data.cta}</span>
                </button>
              </div>
            </div>

            {/* Images */}
            <div className="relative space-y-6">
              <Image
                src="https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Mesa elegante para eventos"
                width={800}
                height={600}
                className="w-full rounded-3xl shadow-2xl h-64 object-cover"
              />
              
              <div className="grid grid-cols-2 gap-4">
                <Image
                  src="https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
                  alt="Chef profesional preparando comida"
                  width={400}
                  height={300}
                  className="w-full rounded-2xl shadow-xl h-32 object-cover"
                />
                <Image
                  src="https://images.pexels.com/photos/696218/pexels-photo-696218.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
                  alt="Buffet de catering elegante"
                  width={400}
                  height={300}
                  className="w-full rounded-2xl shadow-xl h-32 object-cover"
                />
              </div>
              
              {/* Floating Cards */}
              <div className="absolute -top-8 -right-8 glass-elegant p-4 rounded-xl float">
                <div className="text-center">
                  <div className="bg-[#D4AF37] p-2 rounded-full w-fit mx-auto mb-2">
                    <Phone className="text-[#0B1426]" size={20} />
                  </div>
                  <p className="text-white font-semibold text-sm">24/7</p>
                  <p className="text-[#D4AF37] text-xs">Disponibles</p>
                </div>
              </div>

              <div className="absolute -bottom-8 -left-8 glass-elegant p-4 rounded-xl" style={{ animationDelay: "2s" }}>
                <div className="text-center">
                  <div className="bg-[#D4AF37] p-2 rounded-full w-fit mx-auto mb-2">
                    <MessageCircle className="text-[#0B1426]" size={20} />
                  </div>
                  <p className="text-white font-semibold text-sm">WhatsApp</p>
                  <p className="text-[#D4AF37] text-xs">Inmediato</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}