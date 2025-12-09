"use client";

import React from 'react';
import Nav from '@/components/sections/Nav';
import Hero from '@/components/sections/Hero';
import ProductGrid from '@/components/sections/ProductGrid';
import BackInStock from '@/components/sections/BackInStock';
import VideoSection from '@/components/sections/VideoSection';
import PressSection from '@/components/sections/PressSection';
import Footer from '@/components/sections/Footer';

export default function FashionWebsite() {
  const products = [
    { id: 1, name: 'Adire Clutch', price: '₦25,000', oldPrice: '₦28,000', sale: true, image: '/images/hero.png' },
    { id: 2, name: 'Kente Tote', price: '₦35,000', image: '/images/hero.png' },
    { id: 3, name: 'Ankara Crossbody', price: '₦42,000', image: '/images/hero.png' },
    { id: 4, name: 'Indigo Shoulder Bag', price: '₦28,000', oldPrice: '₦38,000', sale: true, image: '/images/hero.png' },
    { id: 5, name: 'Lagos Woven Tote', price: '₦32,000', image: '/images/hero.png' },
    { id: 6, name: 'Textile Messenger', price: '₦40,000', image: '/images/hero.png' },
    { id: 7, name: 'Braided Hobo', price: '₦29,000', oldPrice: '₦45,000', sale: true, image: '/images/hero.png' },
    { id: 8, name: 'Heritage Leather Satchel', price: '₦55,000', image: '/images/hero.png' },
  ];

  return (
    <div className="bg-white min-h-screen" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Nav />
      <Hero />
      <main>
        <section className="max-w-7xl mx-auto px-4 lg:px-6 py-12 lg:py-20 text-center">
          <h2 className="text-2xl lg:text-4xl font-light mb-4 lg:mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>Artistry meets Purpose.</h2>
          <p className="text-sm lg:text-base text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">Amaka celebrates the beauty of African craftsmanship. Each piece is thoughtfully designed to blend contemporary aesthetics with traditional techniques, creating timeless fashion for the modern woman.</p>
        </section>

        <ProductGrid products={products} />
        <BackInStock />
        <VideoSection />
        <PressSection />
      </main>

      <Footer />
    </div>
  );
}

