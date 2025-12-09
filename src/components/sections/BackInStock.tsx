"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function BackInStock() {
  return (
    <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="max-w-7xl mx-auto px-4 lg:px-6 pb-12 lg:pb-20">
      <h2 className="text-xl lg:text-3xl font-light mb-6 lg:mb-12" style={{ fontFamily: 'Poppins, sans-serif' }}>Featured Collections</h2>

      <div className="lg:hidden space-y-6">
        <motion.div whileHover={{ scale: 1.02 }} className="relative group cursor-pointer bg-blue-100 aspect-[4/3] overflow-hidden">
          <div className="w-full h-full flex items-center justify-center" />
          <div className="absolute bottom-4 left-4">
            <button className="flex items-center gap-2 text-sm font-medium underline">Adire Line <ArrowRight className="w-4 h-4" /></button>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          <motion.div className="bg-green-100 overflow-hidden">
            <div className="w-full aspect-square flex items-center justify-center" />
            <div className="p-3">
              <h3 className="text-sm font-medium mb-1">Lagos Woven</h3>
              <p className="text-sm">₦32,000</p>
            </div>
          </motion.div>

          <motion.div className="bg-yellow-100 overflow-hidden">
            <div className="w-full aspect-square flex items-center justify-center" />
            <div className="p-3">
              <button className="flex items-center gap-2 text-sm font-medium underline">Kente Line <ArrowRight className="w-4 h-4" /></button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="hidden lg:grid lg:grid-cols-2 gap-8">
        <motion.div whileHover={{ scale: 1.02 }} className="relative group cursor-pointer bg-blue-100 aspect-[4/3] overflow-hidden">
          <div className="w-full h-full flex items-center justify-center group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute bottom-6 left-6">
            <button className="flex items-center gap-2 text-sm font-medium bg-white px-4 py-2 rounded-full hover:bg-gray-100 transition-colors">Adire Line <ArrowRight className="w-4 h-4" /></button>
          </div>
        </motion.div>

        <div className="space-y-8">
          <motion.div whileHover={{ scale: 1.02 }} className="relative group cursor-pointer bg-yellow-100 aspect-video overflow-hidden">
            <div className="w-full h-full flex items-center justify-center group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute bottom-4 left-4">
              <button className="flex items-center gap-2 text-sm font-medium bg-white px-4 py-2 rounded-full hover:bg-gray-100 transition-colors">Kente Line <ArrowRight className="w-4 h-4" /></button>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -5 }} className="bg-green-100 p-6">
            <div className="w-full h-48 flex items-center justify-center mb-4" />
            <h3 className="text-sm font-medium mb-2">Lagos Woven Tote</h3>
            <p className="text-sm">₦32,000</p>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
