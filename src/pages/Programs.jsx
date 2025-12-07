import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import { NavLink } from 'react-router-dom';
import { Baby, Palette, Book, Trophy, Check, ArrowRight, Clock } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';

const Programs = () => {
    const programs = [
        {
            title: "Infant Program",
            ages: "6 weeks - 18 months",
            desc: "A warm, nurturing environment where your baby feels safe, loved, and ready to explore the world.",
            icon: Baby,
            features: ["Individual CRIBS & Sleep Plans", "Sensory-Rich Environment", "Daily Photo Updates", "1:3 Teacher Ratio"],
            color: "from-pink-400 to-rose-400",
            lightColor: "bg-pink-50",
            textColor: "text-pink-600",
            borderColor: "border-pink-200"
        },
        {
            title: "Toddler Program",
            ages: "18 months - 3 years",
            desc: "Curiosity takes the lead! We turn every moment into a learning opportunity through play.",
            icon: Palette,
            features: ["Potty Training Partners", "Messy Art Projects", "Language Explosion", "Social Skill Building"],
            color: "from-yellow-400 to-orange-400",
            lightColor: "bg-yellow-50",
            textColor: "text-yellow-600",
            borderColor: "border-yellow-200"
        },
        {
            title: "Preschool",
            ages: "3 - 5 years",
            desc: "Getting ready for big school with a focus on literacy, math, and emotional intelligence.",
            icon: Book,
            features: ["Pre-Reading & Phonics", "Mathematics & Logic", "Science Experiments", "Character Development"],
            color: "from-blue-400 to-indigo-400",
            lightColor: "bg-blue-50",
            textColor: "text-blue-600",
            borderColor: "border-blue-200"
        },
        {
            title: "After School",
            ages: "5 - 12 years",
            desc: "A place to unwind, get homework done, and dive into creative hobbies after the bell rings.",
            icon: Trophy,
            features: ["Homework Assistance", "STEM Workshops", "Physical Activities", "Healthy Snacks"],
            color: "from-green-400 to-emerald-400",
            lightColor: "bg-green-50",
            textColor: "text-green-600",
            borderColor: "border-green-200"
        }
    ];

    return (
        <div className="bg-white min-h-screen">
            <PageHeader
                title="Our Programs"
                subtitle="Designed for every stage of your child's amazing journey."
                color="bg-gradient-to-r from-blue-50 to-indigo-50"
            />

            <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="space-y-24">
                    {programs.map((prog, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6 }}
                            className={`flex flex-col lg:flex-row gap-12 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                        >
                            {/* Image / Visual Side */}
                            <div className="flex-1 w-full">
                                <div className={`relative h-96 w-full rounded-[3rem] bg-gradient-to-br ${prog.color} p-1 shadow-2xl rotate-2 hover:rotate-0 transition-all duration-500`}>
                                    <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-[3rem]"></div>
                                    <div className="absolute inset-1 bg-white rounded-[2.8rem] flex items-center justify-center overflow-hidden">
                                        <prog.icon size={120} className={`${prog.textColor} opacity-20 transform -rotate-12`} />
                                        {/* Placeholder for real image */}
                                        <div className="absolute bottom-6 right-6 bg-white py-2 px-4 rounded-xl shadow-lg flex items-center gap-2 border border-gray-100">
                                            <Clock size={16} className="text-gray-400" />
                                            <span className="font-bold text-gray-700 text-sm">{prog.ages}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Content Side */}
                            <div className="flex-1 space-y-6">
                                <div className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase ${prog.lightColor} ${prog.textColor}`}>
                                    Age Group: {prog.ages}
                                </div>
                                <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900">{prog.title}</h2>
                                <p className="text-xl text-gray-500 leading-relaxed font-medium">
                                    {prog.desc}
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                                    {prog.features.map((feat, idx) => (
                                        <div key={idx} className="flex items-center gap-3">
                                            <div className={`w-8 h-8 rounded-full ${prog.lightColor} flex items-center justify-center shrink-0`}>
                                                <Check size={16} className={prog.textColor} />
                                            </div>
                                            <span className="text-gray-700 font-medium">{feat}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-8">
                                    <NavLink to="/admissions">
                                        <Button className="shadow-xl" size="lg">
                                            Enroll Your Child <ArrowRight size={20} className="ml-2" />
                                        </Button>
                                    </NavLink>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-secondary-900 mx-4 md:mx-8 rounded-[3rem] mb-20 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                <div className="relative z-10 max-w-3xl mx-auto px-4">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">Not sure which program fits?</h2>
                    <p className="text-secondary-100 text-lg mb-10">
                        Schedule a tour to meet our director and discuss your child's specific needs.
                    </p>
                    <NavLink to="/contact">
                        <Button variant="secondary" className="bg-white text-secondary-600 hover:bg-gray-100 border-none shadow-2xl">
                            Contact Us Today
                        </Button>
                    </NavLink>
                </div>
            </section>
        </div>
    );
};

export default Programs;
