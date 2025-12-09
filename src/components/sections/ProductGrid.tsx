"use client";

import React from 'react';
import { motion } from 'framer-motion';

type Product = {
  id: number;
  name: string;
  price: string;
  oldPrice?: string;
  sale?: boolean;
  image: string;
};

export default function ProductGrid({ products }: { products: Product[] }) {
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const colors = ['bg-amber-100', 'bg-rose-100', 'bg-indigo-100', 'bg-teal-100', 'bg-orange-100', 'bg-purple-100', 'bg-cyan-100', 'bg-pink-100'];

  return (
    <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={staggerContainer} className="max-w-7xl mx-auto px-4 lg:px-6 pb-12 lg:pb-20">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {products.map((product, index) => (
          <motion.div key={product.id} variants={fadeInUp} whileHover={{ y: -10 }} className="group cursor-pointer">
            <div className={`relative ${colors[index % colors.length]} mb-3 lg:mb-4 overflow-hidden aspect-square`}>
              {product.sale && <span className="absolute top-2 lg:top-3 right-2 lg:right-3 bg-[#5A31FA] text-white text-[10px] lg:text-xs px-2 lg:px-3 py-1 rounded-full z-10">Sale</span>}
              <div className="w-full h-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500" />
            </div>
            <h3 className="text-xs lg:text-sm font-medium mb-1">{product.name}</h3>
            <div className="flex items-center gap-2">
              {product.oldPrice && product.sale && <span className="text-xs lg:text-sm text-gray-400 line-through">{product.oldPrice}</span>}
              <span className="text-xs lg:text-sm font-medium">{product.price}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
