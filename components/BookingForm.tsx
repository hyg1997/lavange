"use client";

import { useState } from "react";
import { Calendar, Clock, User, Mail, Phone, MessageSquare, Send } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const whatsappNumber = "51902068980";
    const message = `¡Hola! Me gustaría agendar una cita:

📋 *Datos del cliente:*
• Nombre: ${formData.name}
• Email: ${formData.email}
• Teléfono: ${formData.phone}

📅 *Fecha y hora solicitada:*
• Fecha: ${formData.date}
• Hora: ${formData.time}

💬 *Mensaje adicional:*
${formData.message || "Sin mensaje adicional"}

¡Espero su respuesta!`;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="booking" className="py-32 relative overflow-x-hidden">
      <div className="absolute inset-0 pattern-theater opacity-30"></div>
      <div className="absolute inset-0 bg-[#2E3D4F]"></div>
      <div className="absolute top-20 left-20 w-32 h-32 bg-[#D4AF37] rounded-full blur-3xl opacity-15"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-[#D4AF37] rounded-full blur-3xl opacity-15"></div>
      <div className="absolute top-1/2 right-10 w-28 h-28 bg-[#D4AF37] rounded-full blur-3xl opacity-12"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            className="text-4xl md:text-6xl font-elegant font-bold mb-8 text-[#D4AF37]"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Agenda tu Evento
          </motion.h2>
          <motion.p 
            className="text-xl text-white/85 max-w-3xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            Completa el formulario y nos contactaremos contigo vía WhatsApp para coordinar todos los detalles
          </motion.p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Form */}
            <motion.div 
              className="glass-elegant rounded-3xl p-10"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative">
                    <User className="absolute left-3 top-3 text-[#D4AF37]" size={20} />
                    <input
                      type="text"
                      name="name"
                      placeholder="Nombre completo"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#0B1426]/60 border border-[#2E3D4F] rounded-xl pl-12 pr-4 py-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all duration-300"
                    />
                  </div>

                  <div className="relative">
                    <Mail className="absolute left-3 top-3 text-[#D4AF37]" size={20} />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#0B1426]/60 border border-[#2E3D4F] rounded-xl pl-12 pr-4 py-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="relative">
                  <Phone className="absolute left-3 top-3 text-amber-400" size={20} />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Teléfono"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#062249]/50 border border-[#0A2F5C] rounded-xl pl-12 pr-4 py-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 text-amber-400" size={20} />
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#062249]/50 border border-[#0A2F5C] rounded-xl pl-12 pr-4 py-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300"
                    />
                  </div>

                  <div className="relative">
                    <Clock className="absolute left-3 top-3 text-amber-400" size={20} />
                    <input
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#062249]/50 border border-[#0A2F5C] rounded-xl pl-12 pr-4 py-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3 text-amber-400" size={20} />
                  <textarea
                    name="message"
                    placeholder="Cuéntanos sobre tu evento (tipo de evento, número de invitados, servicios de interés, etc.)"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full bg-[#062249]/50 border border-[#0A2F5C] rounded-xl pl-12 pr-4 py-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full gradient-gold text-[#062249] py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <Send size={20} />
                  <span>Enviar por WhatsApp</span>
                </button>
              </form>
            </motion.div>

            {/* Image */}
            <motion.div 
              className="relative space-y-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
            >
              <motion.div
                 className="w-full rounded-3xl shadow-2xl overflow-hidden h-64"
                 initial={{ opacity: 0, scale: 0.8 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: 0.7, ease: "easeOut" }}
               >
                 <Image
                   src="https://images.pexels.com/photos/1395964/pexels-photo-1395964.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                   alt="Event planning"
                   width={800}
                   height={600}
                   className="w-full h-full object-cover"
                 />
               </motion.div>
              
              <motion.div
                 className="w-full rounded-3xl shadow-2xl overflow-hidden h-48"
                 initial={{ opacity: 0, scale: 0.8 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: 0.9, ease: "easeOut" }}
               >
                 <Image
                   src="https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop"
                   alt="Catering service"
                   width={800}
                   height={400}
                   className="w-full h-full object-cover"
                 />
               </motion.div>
              
              {/* WhatsApp Info Card */}
              <div className="absolute -bottom-8 -left-8 glass p-6 rounded-2xl">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                    <MessageSquare className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="text-white font-semibold">WhatsApp directo</p>
                    <p className="text-amber-400 text-sm">Respuesta inmediata</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}