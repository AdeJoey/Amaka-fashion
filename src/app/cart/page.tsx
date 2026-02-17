"use client";

import React from 'react';
import Link from 'next/link';
import { Trash2, Plus, Minus, MessageCircle, ArrowRight } from 'lucide-react';
import Navbar from '@/components/sections/Nav';
import Footer from '@/components/sections/Footer';
import { useCart } from '@/lib/store';

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

    const handleCheckout = () => {
        const itemsList = cart.map(item => `- ${item.name} (${item.quantity}x) - ₦${(item.price * item.quantity).toLocaleString()}`).join('\n');
        const message = `Hello, I would like to place an order:\n\n${itemsList}\n\nTotal: ₦${cartTotal.toLocaleString()}\n\nPlease confirm availability.`;
        window.open(`https://wa.me/2348123456789?text=${encodeURIComponent(message)}`, '_blank');
    };

    return (
        <div className="min-h-screen bg-light">
            <Navbar />
            <main className="pt-28 pb-12 max-w-7xl mx-auto px-4 lg:px-6">
                <h1 className="text-3xl lg:text-4xl font-light mb-8 text-primary-dark">Shopping Cart</h1>

                {cart.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-2xl">
                        <h2 className="text-xl mb-4 text-gray-500">Your cart is empty</h2>
                        <Link href="/shop" className="inline-flex items-center gap-2 text-primary hover:underline">
                            Continue Shopping <ArrowRight size={16} />
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-4">
                            {cart.map(item => (
                                <div key={item.id} className="bg-white p-4 rounded-xl flex gap-4 items-center shadow-sm">
                                    <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-medium text-dark">{item.name}</h3>
                                        <p className="text-sm text-gray-500">₦{item.price.toLocaleString()}</p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1 hover:bg-gray-100 rounded">
                                            <Minus size={16} />
                                        </button>
                                        <span className="w-6 text-center">{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-1 hover:bg-gray-100 rounded">
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                    <button onClick={() => removeFromCart(item.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-full">
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-sm h-fit">
                            <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
                            <div className="flex justify-between mb-4">
                                <span className="text-gray-600">Subtotal</span>
                                <span className="font-medium">₦{cartTotal.toLocaleString()}</span>
                            </div>
                            <div className="border-t pt-4 mb-6">
                                <div className="flex justify-between text-lg font-bold">
                                    <span>Total</span>
                                    <span>₦{cartTotal.toLocaleString()}</span>
                                </div>
                            </div>
                            <button
                                onClick={handleCheckout}
                                className="w-full bg-primary text-white py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-primary-dark transition-colors font-medium"
                            >
                                <MessageCircle size={20} />
                                Checkout on WhatsApp
                            </button>
                        </div>
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
}
