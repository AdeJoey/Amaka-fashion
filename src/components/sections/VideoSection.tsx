"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export default function VideoSection() {
  return (
    <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-7xl mx-auto px-4 lg:px-6 pb-12 lg:pb-20">
      <div className="relative bg-purple-100 aspect-video flex items-center justify-center overflow-hidden group cursor-pointer">
        <div className="w-full h-full flex items-center justify-center" />
        <motion.div whileHover={{ scale: 1.1 }} className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 lg:w-20 lg:h-20 bg-white rounded-full flex items-center justify-center shadow-lg">
            <Play className="w-6 h-6 lg:w-8 lg:h-8 ml-1" fill="black" />
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
