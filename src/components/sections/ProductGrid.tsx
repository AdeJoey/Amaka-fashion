"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

type Product = {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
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

  return (
    <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={staggerContainer} className="max-w-7xl mx-auto px-4 lg:px-6 pb-12 lg:pb-20">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {products.map((product) => (
          <Link href={`/products/${product.id}`} key={product.id}>
            <motion.div variants={fadeInUp} whileHover={{ y: -10 }} className="group cursor-pointer">
              <div className="relative mb-3 lg:mb-4 overflow-hidden aspect-square rounded-lg shadow-sm hover:shadow-md transition-shadow">
                {product.sale && <span className="absolute top-2 lg:top-3 right-2 lg:right-3 bg-red-500 text-white text-[10px] lg:text-xs px-2 lg:px-3 py-1 rounded-full z-10 font-medium">Sale</span>}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Shopping bag icon overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <div className="w-12 h-12 lg:w-14 lg:h-14 bg-white rounded-full flex items-center justify-center shadow-lg">
                      <ShoppingBag className="w-5 h-5 lg:w-6 lg:h-6 text-primary" />
                    </div>
                  </motion.div>
                </div>
              </div>
              <h3 className="text-xs lg:text-sm font-medium mb-1">{product.name}</h3>
              <div className="flex items-center gap-2">
                {product.oldPrice && product.sale && <span className="text-xs lg:text-sm text-gray-400 line-through">₦{Number(product.oldPrice).toLocaleString()}</span>}
                <span className="text-xs lg:text-sm font-medium text-primary">₦{Number(product.price).toLocaleString()}</span>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </motion.section>
  );
}

