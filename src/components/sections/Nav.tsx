"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Search, User, ShoppingCart, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/lib/store';

export default function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount } = useCart();

  return (
    <>
      <nav className="hidden lg:block bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-2xl text-primary font-bold tracking-[0.3em] cursor-pointer"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              AMAKA
            </motion.div>
          </Link>

          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-8"
          >
            <Link href="/shop" className="text-sm font-medium text-primary hover:text-primary-dark transition-colors">
              Collections
            </Link>
            <Link href="/about" className="text-sm font-medium text-primary hover:text-primary-dark transition-colors">About</Link>
            <Link href="/journal" className="text-sm font-medium text-primary hover:text-primary-dark transition-colors">Journal</Link>
          </motion.div>

          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-6"
          >
            <Search className="w-5 h-5 cursor-pointer text-primary transition-colors" />
            <Link href="/auth/login">
              <User className="w-5 h-5 cursor-pointer text-primary transition-colors" />
            </Link>
            <Link href="/cart" className="relative group">
              <ShoppingCart className="w-5 h-5 cursor-pointer text-primary transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </motion.div>
        </div>
      </nav>

      <nav className="lg:hidden bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <Link href="/">
            <div className="text-xl font-bold tracking-[0.2em] text-primary" style={{ fontFamily: 'Poppins, sans-serif' }}>
              AMAKA
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-4 h-4 rounded-full flex items-center justify-center text-[10px]">
                  {cartCount}
                </span>
              )}
            </Link>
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
              <div className="px-4 py-4 space-y-4 bg-white">
                <Link href="/shop" className="block w-full text-left text-sm font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Collections</Link>
                <Link href="/about" className="block w-full text-left text-sm font-medium py-2" onClick={() => setMobileMenuOpen(false)}>About</Link>
                <Link href="/auth/login" className="block w-full text-left text-sm font-medium py-2" onClick={() => setMobileMenuOpen(false)}>Login</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
