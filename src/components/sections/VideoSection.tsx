"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export default function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-7xl mx-auto px-4 lg:px-6 pb-12 lg:pb-20">
      <div className="relative aspect-video overflow-hidden rounded-lg group cursor-pointer">
        {!isPlaying ? (
          <>
            <img
              src="https://images.unsplash.com/photo-1558769132-cb1aea3c267d?w=1200&h=675&fit=crop&q=80"
              alt="Behind the scenes of Amaka fashion"
              className="w-full h-full object-cover"
            />
            <motion.div
              whileHover={{ scale: 1.1 }}
              onClick={() => setIsPlaying(true)}
              className="absolute inset-0 flex items-center justify-center bg-black/20"
            >
              <div className="w-16 h-16 lg:w-20 lg:h-20 bg-white rounded-full flex items-center justify-center shadow-lg">
                <Play className="w-6 h-6 lg:w-8 lg:h-8 ml-1" fill="black" />
              </div>
            </motion.div>
          </>
        ) : (
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/mVoPG9HtYF8?autoplay=1"
            title="African Fashion Runway"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
    </motion.section>
  );
}

