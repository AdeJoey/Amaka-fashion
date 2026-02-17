"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function BackInStock() {
  return (
    <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="max-w-7xl mx-auto px-4 lg:px-6 pb-12 lg:pb-20">
      <h2 className="text-xl lg:text-3xl font-light mb-6 lg:mb-12" style={{ fontFamily: 'Poppins, sans-serif' }}>Featured Collections</h2>

      <div className="lg:hidden space-y-6">
        <motion.div whileHover={{ scale: 1.02 }} className="relative group cursor-pointer overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&h=600&fit=crop&q=80"
            alt="Adire Line Collection"
            className="w-full aspect-[4/3] object-cover"
          />
          <div className="absolute bottom-4 left-4">
            <button className="flex items-center gap-2 text-sm font-medium text-white bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm hover:bg-black/70 transition-colors">Adire Line <ArrowRight className="w-4 h-4" /></button>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          <motion.div className="overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=400&fit=crop&q=80"
              alt="Lagos Woven Tote"
              className="w-full aspect-square object-cover"
            />
            <div className="p-3 bg-white">
              <h3 className="text-sm font-medium mb-1">Lagos Woven</h3>
              <p className="text-sm">₦32,000</p>
            </div>
          </motion.div>

          <motion.div className="overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1623849602217-7f189a681e7c?w=400&h=400&fit=crop&q=80"
              alt="Kente Line Collection"
              className="w-full aspect-square object-cover"
            />
            <div className="p-3 bg-white">
              <button className="flex items-center gap-2 text-sm font-medium underline">Kente Line <ArrowRight className="w-4 h-4" /></button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="hidden lg:grid lg:grid-cols-2 gap-8">
        <motion.div whileHover={{ scale: 1.02 }} className="relative group cursor-pointer overflow-hidden rounded-lg">
          <img
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1000&h=750&fit=crop&q=80"
            alt="Adire Line Collection"
            className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute bottom-6 left-6">
            <button className="flex items-center gap-2 text-sm font-medium bg-white px-4 py-2 rounded-full hover:bg-gray-100 transition-colors">Adire Line <ArrowRight className="w-4 h-4" /></button>
          </div>
        </motion.div>

        <div className="space-y-8">
          <motion.div whileHover={{ scale: 1.02 }} className="relative group cursor-pointer overflow-hidden rounded-lg">
            <img
              src="https://images.unsplash.com/photo-1623849602217-7f189a681e7c?w=800&h=450&fit=crop&q=80"
              alt="Kente Line Collection"
              className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute bottom-4 left-4">
              <button className="flex items-center gap-2 text-sm font-medium bg-white px-4 py-2 rounded-full hover:bg-gray-100 transition-colors">Kente Line <ArrowRight className="w-4 h-4" /></button>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-lg shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=400&fit=crop&q=80"
              alt="Lagos Woven Tote"
              className="w-full h-48 object-cover mb-4 rounded"
            />
            <h3 className="text-sm font-medium mb-2">Lagos Woven Tote</h3>
            <p className="text-sm">₦32,000</p>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

