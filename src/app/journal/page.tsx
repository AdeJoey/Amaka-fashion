import React from 'react';
import Navbar from '@/components/sections/Nav';
import Footer from '@/components/sections/Footer';

export default function JournalPage() {
    return (
        <div className="min-h-screen bg-light">
            <Navbar />
            <main className="pt-32 pb-20 max-w-7xl mx-auto px-6">
                <h1 className="text-4xl lg:text-5xl font-light mb-12 text-center text-primary-dark">The Journal</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3].map((item) => (
                        <div key={item} className="group cursor-pointer">
                            <div className="bg-gray-200 aspect-[4/3] mb-4 overflow-hidden">
                                <div className="w-full h-full bg-gray-300 group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <span className="text-xs font-medium text-primary tracking-wider uppercase">Fashion</span>
                            <h2 className="text-xl font-medium mt-2 mb-2 group-hover:text-primary transition-colors">The Future of African Fashion</h2>
                            <p className="text-gray-600 text-sm">Exploring how traditional techniques are evolving in the modern era...</p>
                        </div>
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    );
}
