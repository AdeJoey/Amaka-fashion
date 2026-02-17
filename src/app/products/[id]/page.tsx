"use client";

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingBag, MessageCircle } from 'lucide-react';
import Navbar from '@/components/sections/Nav';
import Footer from '@/components/sections/Footer';
import { getProductById, PRODUCTS } from '@/lib/db'; // In client component we might need to fetch differently or just use the mock directly
import { useCart, Product } from '@/lib/store';

// Since this is a client component, we'll simulate fetching for now using the imported constant
// In a real app with server components, we'd pass data or use an API
const getProduct = (id: number) => PRODUCTS.find(p => p.id === id);

export default function ProductPage() {
    const params = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState<Product | undefined>(undefined);

    useEffect(() => {
        if (params.id) {
            const id = parseInt(params.id as string);
            const found = getProduct(id);
            if (found) setProduct(found);
        }
    }, [params.id]);

    if (!product) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    const handleWhatsApp = () => {
        const message = `Hello, I am interested in buying the ${product.name} for ₦${product.price.toLocaleString()}.`;
        window.open(`https://wa.me/2348123456789?text=${encodeURIComponent(message)}`, '_blank');
    };

    return (
        <div className="min-h-screen bg-light">
            <Navbar />
            <main className="pt-28 pb-12 max-w-7xl mx-auto px-4 lg:px-6">
                <Link href="/shop" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary mb-8 transition-colors">
                    <ArrowLeft size={20} /> Back to Shop
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* Image Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-gray-100 aspect-square rounded-2xl overflow-hidden relative"
                    >
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        {/* Simple decoration */}
                        <div className="absolute inset-0 border-[1px] border-white/20 m-4 rounded-xl pointer-events-none" />
                    </motion.div>

                    {/* Details Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col justify-center"
                    >
                        <span className="text-primary font-medium tracking-wider text-sm mb-2 uppercase">{product.category || 'Collection'}</span>
                        <h1 className="text-4xl lg:text-5xl font-bold mb-4 text-dark">{product.name}</h1>
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-2xl font-medium text-dark">₦{product.price.toLocaleString()}</span>
                            {/* @ts-ignore */}
                            {product.oldPrice && <span className="text-xl text-gray-400 line-through">₦{product.oldPrice.toLocaleString()}</span>}
                        </div>

                        <p className="text-gray-600 mb-8 leading-relaxed">
                            {product.description || "Experience the elegance of African craftsmanship with this piece. Designed for the modern individual who values culture and style."}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={() => addToCart(product)}
                                className="flex-1 bg-dark text-white h-14 rounded-full flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
                            >
                                <ShoppingBag size={20} />
                                Add to Cart
                            </button>
                            <button
                                onClick={handleWhatsApp}
                                className="flex-1 border-2 border-primary text-primary h-14 rounded-full flex items-center justify-center gap-2 hover:bg-primary hover:text-white transition-colors"
                            >
                                <MessageCircle size={20} />
                                Buy on WhatsApp
                            </button>
                        </div>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
