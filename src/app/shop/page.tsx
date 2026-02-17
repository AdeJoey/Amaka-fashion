
import React from 'react';
import ProductGrid from '@/components/sections/ProductGrid';
import Navbar from '@/components/sections/Nav';
import Footer from '@/components/sections/Footer';
import { getProducts } from '@/lib/db';

export default async function ShopPage() {
    const products = await getProducts();

    return (
        <div className="min-h-screen bg-light">
            <Navbar />
            <main className="pt-24 pb-12">
                <div className="max-w-7xl mx-auto px-4 lg:px-6 mb-8">
                    <h1 className="text-3xl lg:text-5xl font-light mb-4 text-primary-dark">Shop Collection</h1>
                    <p className="text-gray-600 max-w-2xl">Explore our curated collection of African-inspired fashion, blending tradition with modern aesthetics.</p>
                </div>
                <ProductGrid products={products} />
            </main>
            <Footer />
        </div>
    );
}
