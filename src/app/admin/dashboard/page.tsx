"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { LayoutDashboard, ShoppingBag, Plus, LogOut } from 'lucide-react';
import { PRODUCTS } from '@/lib/db';

export default function AdminDashboard() {
    const router = useRouter();
    const [products, setProducts] = useState(PRODUCTS);

    useEffect(() => {
        const user = localStorage.getItem('amaka-user');
        if (!user) {
            router.push('/auth/login');
            return;
        }
        const parsed = JSON.parse(user);
        if (parsed.role !== 'admin') {
            router.push('/shop');
        }
    }, [router]);

    const handleLogout = () => {
        localStorage.removeItem('amaka-user');
        router.push('/auth/login');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 hidden lg:block sticky top-0 h-screen">
                <div className="p-6">
                    <Link href="/" className="text-2xl font-bold tracking-[0.2em] text-primary" style={{ fontFamily: 'Poppins, sans-serif' }}>
                        AMAKA
                    </Link>
                </div>
                <nav className="px-4 space-y-2 mt-8">
                    <a href="#" className="flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary rounded-lg font-medium">
                        <LayoutDashboard size={20} /> Dashboard
                    </a>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg hover:text-dark transition-colors">
                        <ShoppingBag size={20} /> Products
                    </a>
                </nav>
                <div className="absolute bottom-8 left-0 w-full px-6">
                    <button onClick={handleLogout} className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors">
                        <LogOut size={20} /> Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-6 lg:p-10">
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-2xl font-semibold mb-1">Dashboard</h1>
                        <p className="text-gray-500 text-sm">Welcome back, Admin</p>
                    </div>
                    <button className="bg-primary text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-primary-dark transition-colors">
                        <Plus size={20} /> Add Product
                    </button>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <h3 className="text-gray-500 text-sm font-medium mb-2">Total Products</h3>
                        <p className="text-3xl font-bold text-dark">{products.length}</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <h3 className="text-gray-500 text-sm font-medium mb-2">Total Orders</h3>
                        <p className="text-3xl font-bold text-dark">12</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <h3 className="text-gray-500 text-sm font-medium mb-2">Revenue</h3>
                        <p className="text-3xl font-bold text-dark">₦450,000</p>
                    </div>
                </div>

                {/* Products Table */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100">
                        <h2 className="font-semibold">Recent Products</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-500 font-medium">
                                <tr>
                                    <th className="px-6 py-3">Product Name</th>
                                    <th className="px-6 py-3">Price</th>
                                    <th className="px-6 py-3">Status</th>
                                    <th className="px-6 py-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {products.map(product => (
                                    <tr key={product.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium text-dark">{product.name}</td>
                                        <td className="px-6 py-4">₦{product.price.toLocaleString()}</td>
                                        <td className="px-6 py-4">
                                            <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">Active</span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-primary hover:underline">Edit</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}
