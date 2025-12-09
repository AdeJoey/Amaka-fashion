"use client";

import React, { useState } from 'react';
import { Menu, X, Search, User, ShoppingCart, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>

      <nav className="hidden lg:block bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-2xl text-[#5a31fa] font-bold tracking-[0.3em]"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            AMAKA
          </motion.div>

          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-8"
          >
            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-medium text-[#5A31FA] transition-colors">
                Collections <ChevronDown className="w-4 h-4" />
              </button>
            </div>
            <button className="text-sm font-medium text-[#5A31FA] transition-colors">About</button>
            <button className="text-sm font-medium text-[#5A31FA] transition-colors">Journal</button>
          </motion.div>

          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-6"
          >
            <Search className="w-5 h-5 cursor-pointer text-[#5A31FA] transition-colors" />
            <User className="w-5 h-5 cursor-pointer text-[#5A31FA] transition-colors" />
            <div className="relative">
              <ShoppingCart className="w-5 h-5 cursor-pointer text-[#5A31FA] transition-colors" />
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">0</span>
            </div>
          </motion.div>
        </div>
      </nav>

      <nav className="lg:hidden bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <div className="text-xl font-bold tracking-[0.2em]" style={{ fontFamily: 'Poppins, sans-serif' }}>
            AMAKA
          </div>

          <div className="flex items-center gap-4">
            <Search className="w-5 h-5" />
            <div className="relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-4 h-4 rounded-full flex items-center justify-center text-[10px]">0</span>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-gray-200 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-4">
                <button className="block w-full text-left text-sm font-medium">Collections</button>
                <button className="block w-full text-left text-sm font-medium">About</button>
                <button className="block w-full text-left text-sm font-medium">Journal</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
