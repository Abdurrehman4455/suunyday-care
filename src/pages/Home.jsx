import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Star, Heart, Shield, BookOpen, Clock, Users, ArrowRight, Play } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const Home = () => {
    return (
        <div className="overflow-hidden bg-white">
            {/* Modern Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                {/* Abstract Background Shapes */}
                <div className="absolute top-0 right-0 -mr-40 -mt-40 w-[800px] h-[800px] bg-gradient-to-br from-primary-100 to-primary-50 rounded-full blur-3xl opacity-40 animate-pulse"></div>
                <div className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-tr from-secondary-100 to-secondary-50 rounded-full blur-3xl opacity-40"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col items-center text-center">

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md text-secondary-600 text-sm font-bold mb-8 border border-secondary-100"
                        >
                            <span className="w-2 h-2 rounded-full bg-secondary-500 animate-pulse"></span>
                            Now Enrolling for Fall 2025
                        </motion.div>

                        <motion.h1
                            initial="hidden"
                            animate="visible"
                            variants={fadeIn}
                            className="text-6xl md:text-8xl font-display font-bold text-gray-900 leading-[0.9] [-webkit-text-stroke:2px_transparent] bg-clip-text mb-8 tracking-tight"
                        >
                            Growing <span className="text-primary-500 relative inline-block">
                                Minds
                                <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                                    <path d="M0 5 Q 50 10 100 5 L 100 10 L 0 10 Z" fill="currentColor" />
                                </svg>
                            </span>, <br className="hidden md:block" />
                            Shaping <span className="text-secondary-500">Futures.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="text-xl md:text-2xl text-gray-500 mb-10 max-w-2xl font-medium leading-relaxed"
                        >
                            A premium early childhood education center where curiosity meets care.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
                        >
                            <NavLink to="/programs">
                                <Button size="lg" className="w-full sm:w-auto shadow-xl shadow-primary-200/50">
                                    Find a Program <ArrowRight size={20} className="ml-2" />
                                </Button>
                            </NavLink>
                            <NavLink to="/contact">
                                <Button variant="outline" size="lg" className="w-full sm:w-auto bg-white/50 backdrop-blur-sm">
                                    Book a Visit
                                </Button>
                            </NavLink>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 100, rotateX: 20 }}
                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="relative mt-20 perspective-1000"
                    >
                        {/* Hero Grid of Images */}
                        <div className="grid grid-cols-12 gap-4 h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl shadow-secondary-100/50">
                            <div className="col-span-4 bg-yellow-100 h-full flex items-center justify-center text-4xl">🎨</div>
                            <div className="col-span-5 bg-blue-100 h-full flex items-center justify-center text-4xl">🧩</div>
                            <div className="col-span-3 bg-pink-100 h-full flex items-center justify-center text-4xl">🧸</div>
                        </div>

                        {/* Floating Badge */}
                        <div className="absolute -bottom-10 -right-10 hidden md:flex items-center gap-4 p-6 bg-white rounded-3xl shadow-xl animate-bounce-slow">
                            <div className="flex -space-x-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-gray-200"></div>
                                ))}
                            </div>
                            <div>
                                <div className="font-bold text-gray-900">500+ Happy</div>
                                <div className="text-sm text-gray-500">Families Trusted</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                        {[
                            { icon: Shield, title: 'Safety First', desc: 'Secure entry, 24/7 monitoring, and fully vetted staff.', color: 'text-emerald-500', bg: 'bg-emerald-50' },
                            { icon: BookOpen, title: 'Smart Curriculum', desc: 'Play-based learning that prepares kids for the future.', color: 'text-indigo-500', bg: 'bg-indigo-50' },
                            { icon: Heart, title: 'Emotional Growth', desc: 'Fostering empathy, kindness, and social bonding.', color: 'text-rose-500', bg: 'bg-rose-50' },
                        ].map((f, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="p-8 rounded-[2.5rem] bg-gray-50/50 hover:bg-white border border-transparent hover:border-gray-100 transition-all duration-300 shadow-sm hover:shadow-xl"
                            >
                                <div className={`w-16 h-16 ${f.bg} ${f.color} rounded-2xl flex items-center justify-center mb-6 text-2xl`}>
                                    <f.icon />
                                </div>
                                <h3 className="text-2xl font-display font-bold text-gray-900 mb-3">{f.title}</h3>
                                <p className="text-gray-500 font-medium leading-relaxed">{f.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials - Chat Bubble Style */}
            <section className="py-24 bg-secondary-900 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-display font-bold text-white mb-4">Mom & Dad Approved</h2>
                        <div className="flex justify-center gap-1">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} className="fill-yellow-400 text-yellow-400" size={24} />)}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            "The staff genuinely cares. My son runs to the door every morning!",
                            "Immaculate facility and such a creative curriculum. Highly recommended.",
                            "We've seen such a huge leap in our daughter's vocabulary. Thank you!"
                        ].map((quote, i) => (
                            <div key={i} className="bg-white p-8 rounded-3xl rounded-bl-sm relative group hover:-translate-y-2 transition-transform duration-300">
                                <p className="text-lg text-gray-600 font-medium leading-relaxed mb-6">"{quote}"</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gray-200"></div>
                                    <div className="font-bold text-gray-900">Happy Parent</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
