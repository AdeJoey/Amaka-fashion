"use client";

import React from 'react';
import { motion } from 'framer-motion';

export default function PressSection() {
  return (
    <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-7xl mx-auto px-4 lg:px-6 pb-12 lg:pb-20">
      <h2 className="text-xl lg:text-3xl font-light mb-8 lg:mb-12 text-center" style={{ fontFamily: 'Poppins, sans-serif' }}>Press & Recognition</h2>
      <div className="space-y-8 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-12">
        <motion.div className="text-center bg-white p-8 rounded-lg shadow-sm" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div className="mb-6 h-12 flex items-center justify-center">
            <span className="text-2xl font-bold tracking-wider text-primary" style={{ fontFamily: 'Poppins, sans-serif' }}>PULSE NIGERIA</span>
          </div>
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=400&fit=crop&q=80"
            alt="Fashion editorial"
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
          <p className="text-xs lg:text-sm text-gray-600 leading-relaxed px-4">"Amaka represents the future of African fashion—bold, innovative, and rooted in our rich cultural heritage. Each piece tells a story of Ibadan's creative spirit."</p>
        </motion.div>
        <motion.div className="text-center bg-white p-8 rounded-lg shadow-sm" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div className="mb-6 h-12 flex items-center justify-center">
            <span className="text-2xl font-bold tracking-wider text-primary" style={{ fontFamily: 'Poppins, sans-serif' }}>VOGUE AFRICA</span>
          </div>
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=400&fit=crop&q=80"
            alt="Fashion magazine"
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
          <p className="text-xs lg:text-sm text-gray-600 leading-relaxed px-4">"Amaka beautifully merges contemporary design with traditional African textiles, creating pieces that celebrate both innovation and our ancestral craftsmanship."</p>
        </motion.div>
      </div>
    </motion.section>
  );
}

