"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative h-[500px] lg:h-[600px] bg-cover bg-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <img src="/images/hero.png" alt="Hero Fashion" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#4a6b8a]/30" />
      </div>

      <div className="absolute inset-0 flex items-center justify-center z-10">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="text-center text-white px-4">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="text-4xl lg:text-6xl font-light mb-3 lg:mb-4 leading-tight" style={{ fontFamily: 'Poppins, sans-serif', letterSpacing: '0.02em' }}>
            Elegance of Heritage.<br />Crafted in Nigeria.
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.7 }} className="text-sm lg:text-base mb-6 lg:mb-8 text-white/90 tracking-wide">
            Timeless African aesthetics for the modern world.
          </motion.p>
          <Link href="/shop">
            <motion.button initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.9 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-8 lg:px-10 py-2.5 lg:py-3 border border-white/80 text-white text-sm tracking-wide hover:bg-white hover:text-black transition-all duration-300" style={{ backdropFilter: 'blur(10px)' }}>
              Shop Collection
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
}
