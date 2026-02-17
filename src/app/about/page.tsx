"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Linkedin } from 'lucide-react';
import Navbar from '@/components/sections/Nav';
import Footer from '@/components/sections/Footer';

const teamMembers = [
    {
        name: 'Amaka Okonkwo',
        role: 'Founder & Creative Director',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&q=80',
        bio: 'With over 15 years in fashion, Amaka founded the brand to celebrate Nigerian heritage through contemporary design.',
        social: {
            instagram: '#',
            twitter: '#',
            linkedin: '#'
        }
    },
    {
        name: 'Chioma Adebayo',
        role: 'Head of Design',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&q=80',
        bio: 'Chioma brings a modern twist to traditional African textiles, creating pieces that are both timeless and trendy.',
        social: {
            instagram: '#',
            twitter: '#',
            linkedin: '#'
        }
    },
    {
        name: 'Emeka Nwankwo',
        role: 'Production Manager',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80',
        bio: 'Emeka ensures every piece meets our high standards, working closely with our artisan partners in Ibadan.',
        social: {
            instagram: '#',
            twitter: '#',
            linkedin: '#'
        }
    },
    {
        name: 'Ngozi Okeke',
        role: 'Marketing Director',
        image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop&q=80',
        bio: 'Ngozi crafts the story behind each collection, connecting our heritage to a global audience.',
        social: {
            instagram: '#',
            twitter: '#',
            linkedin: '#'
        }
    }
];

const values = [
    {
        title: 'Heritage',
        description: 'We honor Nigerian craftsmanship and traditional techniques passed down through generations.'
    },
    {
        title: 'Quality',
        description: 'Every piece is handcrafted with meticulous attention to detail and premium materials.'
    },
    {
        title: 'Sustainability',
        description: 'We partner with local artisans, supporting communities and preserving traditional skills.'
    },
    {
        title: 'Innovation',
        description: 'We blend traditional aesthetics with contemporary design for modern, timeless pieces.'
    }
];

export default function AboutPage() {
    const fadeInUp = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
    };

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="pt-32 pb-16 lg:pt-40 lg:pb-20 max-w-7xl mx-auto px-4 lg:px-6"
            >
                <div className="max-w-4xl mx-auto text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-4xl lg:text-6xl font-light mb-6"
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                        Our Story
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-lg lg:text-xl text-gray-600 leading-relaxed"
                    >
                        Celebrating Nigerian heritage through contemporary fashion. Handcrafted with pride in Ibadan,
                        each piece embodies the spirit of our culture and craftsmanship.
                    </motion.p>
                </div>
            </motion.section>

            {/* Mission Section */}
            <section className="py-12 lg:py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 lg:px-6">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&h=600&fit=crop&q=80"
                                alt="Artisan crafting"
                                className="w-full h-[400px] lg:h-[500px] object-cover rounded-lg shadow-lg"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-3xl lg:text-4xl font-light mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
                                Our Mission
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-4">
                                Amaka was born from a desire to bridge the gap between traditional African craftsmanship
                                and contemporary global fashion. Founded in Ibadan, Nigeria, we work with local artisans
                                to create pieces that tell a story of heritage, skill, and beauty.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                Every piece is a testament to the rich culture of Nigeria, reimagined for the modern woman
                                who values authenticity, elegance, and sustainability.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-12 lg:py-20">
                <div className="max-w-7xl mx-auto px-4 lg:px-6">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl lg:text-4xl font-light text-center mb-12 lg:mb-16"
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                        Our Values
                    </motion.h2>
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                    >
                        {values.map((value, index) => (
                            <motion.div
                                key={index}
                                variants={fadeInUp}
                                className="text-center p-6 rounded-lg bg-gray-50 hover:shadow-md transition-shadow"
                            >
                                <h3 className="text-xl font-semibold mb-3 text-primary">{value.title}</h3>
                                <p className="text-gray-600 text-sm">{value.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-12 lg:py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 lg:px-6">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl lg:text-4xl font-light text-center mb-12 lg:mb-16"
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                        Meet Our Team
                    </motion.h2>
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10"
                    >
                        {teamMembers.map((member, index) => (
                            <motion.div
                                key={index}
                                variants={fadeInUp}
                                className="group"
                            >
                                <div className="relative overflow-hidden rounded-lg mb-4 aspect-square">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                                        <div className="flex gap-4">
                                            <a href={member.social.instagram} className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                                                <Instagram className="w-4 h-4 text-gray-800" />
                                            </a>
                                            <a href={member.social.twitter} className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                                                <Twitter className="w-4 h-4 text-gray-800" />
                                            </a>
                                            <a href={member.social.linkedin} className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                                                <Linkedin className="w-4 h-4 text-gray-800" />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                                <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                                <p className="text-sm text-primary mb-2">{member.role}</p>
                                <p className="text-sm text-gray-600 leading-relaxed">{member.bio}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 lg:py-24">
                <div className="max-w-4xl mx-auto px-4 lg:px-6 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl lg:text-4xl font-light mb-6"
                        style={{ fontFamily: 'Poppins, sans-serif' }}
                    >
                        Join Our Journey
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 mb-8"
                    >
                        Experience the beauty of Nigerian craftsmanship. Each piece tells a story.
                    </motion.p>
                    <motion.a
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        href="/shop"
                        className="inline-block px-8 py-3 bg-primary text-white rounded hover:bg-primary-dark transition-colors"
                    >
                        Explore Collections
                    </motion.a>
                </div>
            </section>

            <Footer />
        </div>
    );
}
