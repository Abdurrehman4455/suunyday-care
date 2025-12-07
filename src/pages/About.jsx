import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Users, Clock, MapPin, Award } from 'lucide-react';
import Card from '../components/ui/Card';
import PageHeader from '../components/ui/PageHeader';

const About = () => {
    return (
        <div className="bg-white">
            <PageHeader
                title="About Sunny Days"
                subtitle="Nurturing hearts and minds since 2010."
                color="bg-gradient-to-r from-teal-50 to-emerald-50"
            />

            {/* Mission & Vision */}
            <section className="py-20 relative overflow-hidden">
                {/* Decorative blob */}
                <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-30 -z-10"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-bold">
                                <Award size={16} /> Award Winning Care
                            </div>
                            <h2 className="text-4xl font-display font-bold text-gray-900 leading-tight">
                                More than a daycare.<br />
                                <span className="text-primary-500">A second home.</span>
                            </h2>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                We believe that every child is unique and deserves an environment that fosters their individual growth. Our approach combines structured learning with free-spirited play, ensuring that your little one develops socially, emotionally, and academically.
                            </p>

                            <div className="space-y-4">
                                {[
                                    { title: 'Certified Excellence', desc: 'State-licensed facility with top-tier ratings.' },
                                    { title: 'Holistic Development', desc: 'Focusing on head, heart, and hands.' },
                                    { title: 'Nutritious Meals', desc: 'Fresh, organic meals prepared daily.' }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="mt-1">
                                            <CheckCircle className="text-green-500" size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 text-lg">{item.title}</h4>
                                            <p className="text-gray-500">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <div className="aspect-square rounded-[3rem] bg-gray-100 overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-all duration-500 border-8 border-white">
                                <div className="w-full h-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
                                    <span className="text-6xl">🏫</span>
                                </div>
                            </div>
                            {/* Floating cards */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 4 }}
                                className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-xl max-w-xs"
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <Users className="text-blue-500" size={24} />
                                    <span className="font-bold text-gray-900">Expert Staff</span>
                                </div>
                                <p className="text-sm text-gray-500">10+ years average experience per teacher.</p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-display font-bold text-gray-900 mb-6">Meet the Dream Team</h2>
                        <p className="text-xl text-gray-500 max-w-2xl mx-auto">Passionate educators dedicated to your child's success.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { name: 'Sarah Johnson', role: 'Director', color: 'bg-yellow-100', icon: '👩‍🏫' },
                            { name: 'Mike Williams', role: 'Lead Teacher', color: 'bg-blue-100', icon: '👨‍🏫' },
                            { name: 'Jessica Davis', role: 'Infant Specialist', color: 'bg-pink-100', icon: '👩‍⚕️' },
                            { name: 'Emily Wilson', role: 'Arts Coordinator', color: 'bg-purple-100', icon: '🎨' },
                        ].map((member, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 text-center group"
                            >
                                <div className={`w-32 h-32 mx-auto ${member.color} rounded-full mb-6 flex items-center justify-center text-4xl shadow-inner group-hover:scale-110 transition-transform duration-300`}>
                                    {member.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                                <p className="text-primary-600 font-medium mb-4">{member.role}</p>
                                <div className="flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                                    <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                                    <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
