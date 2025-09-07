"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface AboutProps {
  data: {
    title: string;
    description: string;
  };
}

export default function About({ data }: AboutProps) {
  return (
    <section id="about" className="py-32 relative overflow-x-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-spotlights opacity-30"></div>
      <div className="absolute inset-0 bg-[#1A2332]"></div>
      <div className="absolute top-20 left-20 w-32 h-32 bg-[#D4AF37] rounded-full blur-3xl opacity-15"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-[#D4AF37] rounded-full blur-3xl opacity-15"></div>
      <div className="absolute top-1/3 left-10 w-30 h-30 bg-[#D4AF37] rounded-full blur-3xl opacity-12"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-4xl md:text-6xl font-elegant font-bold mb-12 uppercase"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {data.title}
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              className="relative group"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            >
              <div className="absolute -inset-4 bg-[#D4AF37]/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <motion.div
                className="w-full rounded-3xl shadow-2xl hover-lift relative z-10 overflow-hidden"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
              >
                <Image
                  src="https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                  alt="Equipo profesional de catering"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Elegant decorative elements */}
              <motion.div
                className="absolute -top-6 -right-6 w-36 h-36 rounded-full overflow-hidden shadow-2xl opacity-90 hover-lift"
                initial={{ opacity: 0, scale: 0, rotate: -180 }}
                whileInView={{ opacity: 0.9, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
              >
                <Image
                  src="https://images.pexels.com/photos/2788792/pexels-photo-2788792.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
                  alt="Servicio de catering profesional"
                  width={300}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Geometric accent */}
              <motion.div
                className="absolute -bottom-4 -left-4 w-20 h-20 border-2 border-[#D4AF37]/30 rounded-full"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.8, ease: "easeOut" }}
              ></motion.div>
              <motion.div
                className="absolute top-1/2 -left-8 w-3 h-3 bg-[#D4AF37] rounded-full opacity-60"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 0.6, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 1, ease: "easeOut" }}
              ></motion.div>
            </motion.div>

            <div>
              <motion.p
                className="text-xl leading-relaxed text-white/90 mb-12 font-light"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              >
                {data.description}
              </motion.p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div
                  className="glass-premium p-10 rounded-3xl hover-lift group"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-[#D4AF37]/20 rounded-full flex items-center justify-center mr-4">
                      <div className="w-6 h-6 bg-[#D4AF37] rounded-full"></div>
                    </div>
                    <h4 className="text-[#D4AF37] font-elegant font-bold text-2xl">
                      Experiencia
                    </h4>
                  </div>
                  <p className="text-white/90 font-medium text-lg leading-relaxed">
                    Más de 10 años creando eventos memorables y experiencias
                    únicas
                  </p>
                </motion.div>
                <motion.div
                  className="glass-premium p-10 rounded-3xl hover-lift group"
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-[#D4AF37]/20 rounded-full flex items-center justify-center mr-4">
                      <div className="w-6 h-6 bg-[#D4AF37] rounded-full"></div>
                    </div>
                    <h4 className="text-[#D4AF37] font-elegant font-bold text-2xl">
                      Profesionales
                    </h4>
                  </div>
                  <p className="text-white/90 font-medium text-lg leading-relaxed">
                    Equipo especializado y certificado en alta gastronomía
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
