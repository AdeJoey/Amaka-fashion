"use client";

import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12 lg:py-16">
        <div className="lg:hidden space-y-8">
          <div>
            <h3 className="font-semibold mb-4 text-sm">Shop</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><a href="#">Collections</a></li>
              <li><a href="#">New Arrivals</a></li>
              <li><a href="#">Sale</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-sm">Info</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><a href="#">About Amaka</a></li>
              <li><a href="#">Contact us</a></li>
              <li><a href="#">Shipping & Returns</a></li>
              <li><a href="#">Journal</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-sm">Our Story</h3>
            <p className="text-sm text-gray-600">Amaka celebrates African heritage through contemporary fashion design, crafted in Ibadan, Nigeria.</p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-sm">Subscribe to our emails</h3>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="flex-1 px-4 py-2 border border-gray-300 text-sm focus:outline-none focus:border-[#5A31FA] rounded" />
              <button className="px-4 py-2 bg-black text-white rounded hover:bg-[#5A31FA] transition-colors"><ArrowRight className="w-5 h-5" /></button>
            </div>
          </div>

          <div className="flex justify-center gap-6 pt-4">
            {['Twitter', 'Facebook', 'Instagram', 'TikTok', 'YouTube'].map((social) => (
              <a key={social} href="#" className="w-5 h-5 hover:opacity-70 transition-opacity" aria-label={social}><div className="w-full h-full bg-gray-400 rounded-full" /></a>
            ))}
          </div>

          <div className="space-y-4 pt-4 border-t border-gray-200">
            <div>
              <p className="text-xs mb-2 text-gray-600">Country/region</p>
              <select className="w-full border border-gray-300 px-3 py-2 text-sm rounded focus:outline-none focus:border-[#5A31FA]"><option>Canada (CAD $)</option></select>
            </div>
            <div>
              <p className="text-xs mb-2 text-gray-600">Language</p>
              <select className="w-full border border-gray-300 px-3 py-2 text-sm rounded focus:outline-none focus:border-[#5A31FA]"><option>English</option></select>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 justify-center pt-4">
            {['Shop Pay', 'Visa', 'MC', 'Apple Pay', 'Google Pay', 'Amex'].map((payment) => (
              <div key={payment} className="w-12 h-8 bg-gray-200 rounded flex items-center justify-center text-[10px] font-medium">{payment.slice(0, 2)}</div>
            ))}
          </div>

          <p className="text-xs text-center text-gray-500 pt-4">© 2025 Amaka | Handcrafted in Ibadan, Nigeria 🇳🇬</p>
        </div>

        <div className="hidden lg:block">
          <div className="grid grid-cols-4 gap-12 mb-16">
            <div>
              <h3 className="font-semibold mb-4 text-sm">Shop</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-[#5A31FA] transition-colors">Collections</a></li>
                <li><a href="#" className="hover:text-[#5A31FA] transition-colors">New Arrivals</a></li>
                <li><a href="#" className="hover:text-[#5A31FA] transition-colors">Sale</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-sm">Info</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-[#5A31FA] transition-colors">About Amaka</a></li>
                <li><a href="#" className="hover:text-[#5A31FA] transition-colors">Contact us</a></li>
                <li><a href="#" className="hover:text-[#5A31FA] transition-colors">Shipping & Returns</a></li>
              </ul>
            </div>
            <div className="col-span-2">
              <div className="text-3xl font-bold tracking-[0.3em] mb-8" style={{ fontFamily: 'Poppins, sans-serif' }}>AMAKA</div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="font-semibold mb-4 text-sm">Subscribe to our emails</h3>
                <div className="flex gap-2">
                  <input type="email" placeholder="Email" className="px-4 py-2 border border-gray-300 focus:outline-none focus:border-[#5A31FA] w-80 rounded" />
                  <button className="px-6 py-2 bg-black text-white hover:bg-[#5A31FA] transition-colors rounded"><ArrowRight className="w-5 h-5" /></button>
                </div>
              </div>
              <div className="flex gap-6">
                {['Twitter', 'Facebook', 'Pinterest', 'Instagram', 'TikTok', 'Tumblr', 'Snapchat', 'YouTube', 'Vimeo'].map((social) => (
                  <a key={social} href="#" className="w-5 h-5 hover:opacity-70 transition-opacity" aria-label={social}><div className="w-full h-full bg-gray-400 rounded-full" /></a>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center text-sm text-gray-600">
              <div className="flex gap-8">
                <div>
                  <p className="mb-2 text-xs">Country/region</p>
                  <select className="border border-gray-300 px-3 py-1 text-sm rounded focus:outline-none focus:border-[#5A31FA]"><option>Canada (CAD $)</option></select>
                </div>
                <div>
                  <p className="mb-2 text-xs">Language</p>
                  <select className="border border-gray-300 px-3 py-1 text-sm rounded focus:outline-none focus:border-[#5A31FA]"><option>English</option></select>
                </div>
              </div>
              <div className="flex gap-3">
                {['Shop Pay', 'Visa', 'Mastercard', 'Apple Pay', 'Google Pay', 'Amex'].map((payment) => (
                  <div key={payment} className="w-12 h-8 bg-gray-200 rounded flex items-center justify-center"><span className="text-xs">{payment.slice(0, 2)}</span></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
