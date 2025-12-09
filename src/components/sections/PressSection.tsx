"use client";

import React from 'react';
import { motion } from 'framer-motion';

export default function PressSection() {
  return (
    <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-7xl mx-auto px-4 lg:px-6 pb-12 lg:pb-20">
      <div className="space-y-8 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-12">
        <motion.div className="text-center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div className="mb-4 lg:mb-6 h-8 flex items-center justify-center"><span className="text-xl font-bold">PULSE NIGERIA</span></div>
          <p className="text-xs lg:text-sm text-gray-600 leading-relaxed px-4">"Amaka represents the future of African fashion—bold, innovative, and rooted in our rich cultural heritage. Each piece tells a story of Ibadan's creative spirit."</p>
        </motion.div>
        <motion.div className="text-center" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div className="mb-4 lg:mb-6 h-8 flex items-center justify-center"><span className="text-xl font-bold">VOGUE AFRICA</span></div>
          <p className="text-xs lg:text-sm text-gray-600 leading-relaxed px-4">"Amaka beautifully merges contemporary design with traditional African textiles, creating pieces that celebrate both innovation and our ancestral craftsmanship."</p>
        </motion.div>
      </div>
    </motion.section>
  );
}
