"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/sections/Nav';
import Footer from '@/components/sections/Footer';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Simulate login
        setTimeout(() => {
            // In a real app, validation and API call here
            if (email === 'admin@amaka.com' && password === 'admin') {
                localStorage.setItem('amaka-user', JSON.stringify({ email, role: 'admin' }));
                router.push('/admin/dashboard');
            } else {
                localStorage.setItem('amaka-user', JSON.stringify({ email, role: 'user' }));
                router.push('/shop');
            }
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-light">
            <Navbar />
            <main className="pt-32 pb-20 flex items-center justify-center px-4">
                <div className="bg-white p-8 lg:p-12 rounded-2xl shadow-sm max-w-md w-full">
                    <h1 className="text-3xl font-light text-center mb-8 text-dark">Welcome Back</h1>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                placeholder="you@example.com"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                placeholder="••••••••"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary text-white py-3 rounded-xl font-medium hover:bg-primary-dark transition-colors disabled:opacity-50"
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>

                        <p className="text-center text-sm text-gray-500 mt-4">
                            Don't have an account? <Link href="/auth/signup" className="text-primary hover:underline">Sign up</Link>
                        </p>
                        <div className="mt-4 p-3 bg-blue-50 text-blue-700 text-xs rounded-lg">
                            <p><strong>Demo Admin:</strong> admin@amaka.com / admin</p>
                        </div>
                    </form>
                </div>
            </main>
            <Footer />
        </div>
    );
}
