"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

interface HeroProps {
  data: {
    title: string;
    subtitle: string;
    tagline: string;
    cta: string;
  };
}

export default function Hero({ data }: HeroProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToBooking = () => {
    document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-x-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-stars opacity-30"></div>
      <div className="absolute inset-0 bg-[#0B1426]"></div>
      <div className="absolute top-20 left-20 w-32 h-32 bg-[#D4AF37] rounded-full blur-3xl opacity-15"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-[#D4AF37] rounded-full blur-3xl opacity-15"></div>
      <div className="absolute top-1/2 left-10 w-24 h-24 bg-[#D4AF37] rounded-full blur-3xl opacity-10"></div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative">
            <motion.h1
              className="text-6xl md:text-8xl font-logo font-bold mb-8 text-shadow-elegant"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="uppercase tracking-wider">{data.title}</span>
            </motion.h1>
            <motion.div
              className="absolute -top-4 -right-4 w-24 h-24 border border-[#D4AF37]/20 rounded-full opacity-30"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            ></motion.div>
          </div>

          <motion.h2
            className="text-2xl md:text-4xl mb-10 text-white/95 font-elegant font-medium tracking-wide"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          >
            {data.subtitle}
          </motion.h2>

          <motion.p
            className="text-xl md:text-2xl mb-16 text-white/90 max-w-4xl mx-auto leading-relaxed font-light"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
          >
            {data.tagline}
          </motion.p>

          <motion.div
            className="relative inline-block"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.9, ease: "easeOut" }}
          >
            <button
              onClick={scrollToBooking}
              className="bg-[#D4AF37] text-[#0B1426] px-16 py-6 rounded-full text-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-500 transform inline-flex items-center space-x-3 font-elegant tracking-wide relative overflow-hidden group"
            >
              <span className="relative z-10">{data.cta}</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </button>
            <div className="absolute -inset-2 bg-[#D4AF37]/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.2, ease: "easeOut" }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-[#D4AF37]" size={32} />
        </motion.div>
      </motion.div>
    </section>
  );
}
